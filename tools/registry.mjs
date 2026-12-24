import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import { slug } from 'github-slugger';
import { marked } from 'marked';

function requireValue(condition, message) {
  if (!condition) throw new Error(message);
}

function https(value) {
  const url = new URL(value);
  requireValue(url.protocol === 'https:' && !url.username && !url.password,
    'Expected HTTPS without credentials');
  return url.href;
}

function reportIdentity(value) {
  const url = new URL(https(value));
  url.hash = '';
  for (const key of [...url.searchParams.keys()]) {
    if (/^(utm_.*|gclid|fbclid)$/i.test(key)) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  return url.href;
}

function listingTokens(markdown) {
  const tokens = marked.lexer(markdown);
  const boundary = (depth, name) => {
    const match = (t) => t.type === 'heading' && t.depth === depth && t.text === name;
    const matches = tokens.filter(match);
    requireValue(matches.length === 1, 'Invalid registry boundary: ' + name);
    return tokens.indexOf(matches[0]);
  };
  const nav = boundary(2, 'Ecosystem Navigation');
  const start = boundary(2, 'Open Table Formats');
  const end = boundary(3, 'Affiliation Disclosure');
  requireValue(nav < start && start < end, 'Invalid registry boundary order');

  // Use the navigation table as a second source for the expected section set.
  const navigation = tokens.slice(nav + 1, start);
  requireValue(!navigation.some((t) => t.type === 'heading'), 'Unexpected category before directory');
  const tables = navigation.filter((t) => t.type === 'table');
  requireValue(tables.length === 1 && tables[0].header.length === 2, 'Expected one category table');
  const links = tables[0].rows.flatMap((row) => row[1].tokens)
    .filter((t) => t.type === 'link').map((t) => t.href);
  const remaining = new Set(links);
  requireValue(remaining.size === links.length, 'Duplicate category link');
  const listings = tokens.slice(start, end);
  for (const t of listings) {
    if (t.type !== 'heading') continue;
    requireValue(t.depth === 2 && remaining.delete('#' + slug(t.text)),
      'Unexpected or duplicate category: ' + t.text);
  }
  requireValue(!remaining.size, 'Missing directory category');
  return listings;
}

// Only the first link of a directory list item identifies the entry. Links in
// qualifications, nested bullets, report lists and prose are not projects.
export function directory(markdown) {
  const entries = new Map();
  const names = new Map();
  let category;
  for (const token of listingTokens(markdown)) {
    if (token.type === 'heading') category = token.text;
    if (token.type !== 'list') continue;
    for (const item of token.items) {
      const tokens = item.tokens[0].tokens;
      const markedAffiliation = tokens?.[0]?.text === '(maintainer-affiliated) ';
      const maintainerAffiliation = markedAffiliation ? 'disclosed' : 'not-marked';
      const link = tokens?.[markedAffiliation ? 1 : 0];
      requireValue(link?.type === 'link' && link.text.trim(), 'Missing entry link in ' + category);
      // A wrapped separator can be parsed as a nested list by marked.
      const offset = (markedAffiliation ? tokens[0].raw.length : 0) + link.raw.length;
      requireValue(/^\s+-\s+\S/.test(item.text.slice(offset)), 'Missing entry description in ' + category);
      const url = https(link.href);
      const name = link.text.trim();
      const key = name.toLowerCase();
      const entry = entries.get(url) ?? { name, url, maintainerAffiliation, categories: [], listing: 'L1', evidence: [] };
      requireValue(entry.name === name && entry.maintainerAffiliation === maintainerAffiliation &&
        (!names.has(key) || names.get(key) === url), 'Conflicting entry: ' + name);
      requireValue(!entry.categories.includes(category), 'Duplicate entry: ' + name);
      entry.categories.push(category);
      names.set(key, url);
      entries.set(url, entry);
    }
  }
  requireValue(entries.size, 'Missing registry entries');
  return entries;
}

function fields(object, strings, required = [], optional = []) {
  requireValue(object && typeof object === 'object' && !Array.isArray(object), 'Expected record');
  for (const key of [...strings, ...required]) {
    requireValue(Object.hasOwn(object, key), 'Missing ' + key);
  }
  for (const key of Object.keys(object)) {
    requireValue(strings.includes(key) || required.includes(key) || optional.includes(key), 'Unexpected field: ' + key);
  }
  for (const key of strings) {
    requireValue(typeof object[key] === 'string' && object[key].trim() === object[key] &&
      object[key].length > 0, 'Invalid ' + key);
  }
}

function checkRun(run, keys) {
  fields(run, keys, ['passed', 'failed', 'skipped', 'exitCode']);
  requireValue(Number.isSafeInteger(run.passed) && run.passed > 0 &&
    run.failed === 0 && run.skipped === 0 && run.exitCode === 0, 'A complete passing run is required');
}

function evidenceLevel(record) {
  fields(record, ['url', 'version', 'scope', 'limits'], ['review'],
    ['integration', 'conformance', 'independent']);
  requireValue(!/^(latest|main|master|head|\*)$/i.test(record.version), 'Pin a version');
  const { review, integration, conformance, independent } = record;
  fields(review, ['date', 'reviewer', 'affiliation', 'source', 'decision']);
  requireValue(/^\d{4}-\d{2}-\d{2}$/.test(review.date) &&
    new Date(review.date).toISOString().slice(0, 10) === review.date, 'Invalid review date');
  https(review.source);
  requireValue(/^https:\/\/github\.com\/open-data-agent-platform\/awesome-odap\/(?:issues|pull)\/[1-9]\d*#(?:issuecomment|pullrequestreview)-[1-9]\d*$/.test(review.decision),
    'Link the public registry review decision');
  if (!Object.hasOwn(record, 'integration')) {
    requireValue(!Object.hasOwn(record, 'conformance') && !Object.hasOwn(record, 'independent'),
      'Missing integration');
    return 'L2';
  }
  fields(integration, ['profile', 'code', 'run']);
  requireValue(!/(?:^|[\s@:/#-])(?:latest|main|master|head|\*)$/i.test(integration.profile),
    'Pin the integration profile revision');
  https(integration.code);
  https(integration.run);
  if (!Object.hasOwn(record, 'conformance')) {
    requireValue(!Object.hasOwn(record, 'independent'), 'Missing conformance');
    return 'L3';
  }
  checkRun(conformance, ['suite', 'report']);
  https(conformance.suite);
  const report = reportIdentity(conformance.report);
  if (!Object.hasOwn(record, 'independent')) return 'L4';

  checkRun(independent, ['verifier', 'affiliation', 'projectAffiliation', 'disclosure', 'report']);
  https(independent.disclosure);
  const identity = (name) => name.toLowerCase().replace(/^@/, '');
  requireValue(identity(independent.verifier) !== identity(review.reviewer) &&
    identity(independent.affiliation) !== identity(review.affiliation) &&
    identity(independent.affiliation) !== identity(independent.projectAffiliation),
    'Independent verifier must be separate from reviewer and project');
  requireValue(independent.passed === conformance.passed &&
    reportIdentity(independent.report) !== report,
    'Provide a separate rerun report covering the same cases');
  return 'L5';
}

export function registry(markdown, records) {
  const entries = directory(markdown);
  requireValue(Array.isArray(records), 'Expected an array of evidence records');
  for (const record of records) {
    const level = evidenceLevel(record);
    const entry = entries.get(https(record.url));
    requireValue(entry, 'Evidence has no matching directory entry');
    requireValue(!entry.evidence.some((item) => item.version === record.version &&
      item.scope === record.scope), 'Duplicate evidence scope');
    entry.evidence.push({ ...record, level });
  }
  return [...entries.values()];
}

export function readRegistry() {
  const read = (file) => fs.readFileSync(new URL('../' + file, import.meta.url), 'utf8');
  return registry(read('README.md'), JSON.parse(read('registry/evidence.json')));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(readRegistry(), null, 2));
}
