import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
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

// Only the first link of a directory list item identifies the entry. Links in
// qualifications, nested bullets, report lists and prose are not projects.
export function directory(markdown) {
  const entries = new Map();
  const names = new Map();
  let category;
  let ended = false;
  for (const token of marked.lexer(markdown)) {
    if (token.type === 'heading') {
      if (token.depth === 3 && token.text === 'Affiliation Disclosure') {
        ended = true;
        break;
      }
      if (token.depth === 2 && (category || token.text === 'Open Table Formats')) {
        category = token.text;
      }
    }
    if (!category || token.type !== 'list') continue;
    for (const item of token.items) {
      const tokens = item.tokens[0].tokens;
      const markedAffiliation = tokens?.[0]?.text === '(maintainer-affiliated) ';
      const maintainerAffiliation = markedAffiliation ? 'disclosed' : 'not-marked';
      const link = tokens?.[markedAffiliation ? 1 : 0];
      requireValue(link?.type === 'link' && link.text.trim(), 'Missing entry link in ' + category);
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
  requireValue(ended && entries.size, 'Missing registry section boundaries or entries');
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
  https(integration.code);
  https(integration.run);
  if (!Object.hasOwn(record, 'conformance')) {
    requireValue(!Object.hasOwn(record, 'independent'), 'Missing conformance');
    return 'L3';
  }
  checkRun(conformance, ['suite', 'report']);
  https(conformance.suite);
  const report = https(conformance.report);
  if (!Object.hasOwn(record, 'independent')) return 'L4';

  checkRun(independent, ['verifier', 'affiliation', 'projectAffiliation', 'disclosure', 'report']);
  https(independent.disclosure);
  const identity = (name) => name.toLowerCase().replace(/^@/, '');
  requireValue(identity(independent.verifier) !== identity(review.reviewer) &&
    identity(independent.affiliation) !== identity(review.affiliation) &&
    identity(independent.affiliation) !== identity(independent.projectAffiliation),
    'Independent verifier must be separate from reviewer and project');
  requireValue(independent.passed === conformance.passed &&
    https(independent.report).split('#')[0] !== report.split('#')[0],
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
