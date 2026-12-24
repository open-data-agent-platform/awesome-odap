import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { registry, readRegistry } from '../tools/registry.mjs';

const url = 'https://project.example/';
const readme = `## Reports

- [PDF](https://paper.example/)

## Ecosystem Navigation

| Find | Categories |
|---|---|
| Data | [Tables](#open-table-formats) |
| Tools | [Products](#reference-products-and-implementations) |

## Open Table Formats

- [Example](https://project.example/) - See [notes](https://project.example/docs).

## Reference Products and Implementations

- [Example](https://project.example/) - Same resource.
- (maintainer-affiliated) [Other](https://other.example/) - Reference tool.

### Affiliation Disclosure

- [Not a listing](https://elsewhere.example/)`;

const record = {
  url, version: '1.0.0', scope: 'Test edition: read', limits: 'Excludes writes',
  review: {
    date: '2026-12-24', reviewer: 'Reviewer', affiliation: 'Review team',
    source: url + 'docs/1.0.0',
    decision: 'https://github.com/open-data-agent-platform/awesome-odap/issues/123456#issuecomment-123456'
  }
};
const integration = { profile: 'Test profile 1', code: url + 'src', run: url + 'demo' };
const conformance = {
  suite: url + 'v1', report: url + 'run', passed: 2, failed: 0, skipped: 0, exitCode: 0
};
const independent = {
  verifier: 'Another', affiliation: 'External', projectAffiliation: 'Project',
  disclosure: 'https://other.example/coi', report: 'https://other.example/run',
  passed: 2, failed: 0, skipped: 0, exitCode: 0
};
const complete = { ...record, integration, conformance, independent };

test('only primary directory links are listed; cross-listing retains both categories', () => {
  const items = registry(readme, []);
  assert.equal(items.length, 2);
  assert.deepEqual(items[0], {
    name: 'Example', url, maintainerAffiliation: 'not-marked',
    categories: ['Open Table Formats', 'Reference Products and Implementations'],
    listing: 'L1', evidence: []
  });
  assert.equal(items[1].maintainerAffiliation, 'disclosed');
});

test('invalid or ambiguous listings fail instead of dropping entries', () => {
  for (const change of [
    ['### Affiliation Disclosure', '### Other'],
    ['Reference Products and Implementations', 'Open Table Formats'],
    ['[Example]', '[Alias]'], ['https://project.example/', 'https://different.example/'],
    ['https://project.example/', 'http://project.example/'],
    ['[Example]', 'unlinked']
  ]) assert.throws(() => registry(readme.replace(...change), []));
});

test('a misplaced boundary, unindexed category or empty description fails the export', () => {
  for (const change of [
    ['## Reference Products', '### Affiliation Disclosure\n\n## Reference Products'],
    ['## Open Table Formats', '## Unlisted\n\n## Open Table Formats'],
    ['## Reference Products', '## Unlisted\n\n- [Extra](https://extra.example) - Extra.\n\n## Reference Products'],
    ['## Reference Products', '## Open Table Formats\n\n## Reference Products'],
    ['[Tables](#open-table-formats)', '[Tables](#unknown)'],
    [' - Same resource.', ''],
    [' - Same resource.', ' -   ']
  ]) assert.throws(() => registry(readme.replace(...change), []), /boundary|category|description/);
});

test('evidence applies only to the matching scope and version, never the whole listing', () => {
  const [one, other] = registry(readme, [
    record, { ...record, integration, scope: 'Second scope' },
    { ...record, integration, conformance, version: '2.0.0' }, { ...complete, version: '3.0.0' }
  ]);
  assert.deepEqual(one.evidence.map((r) => r.level), ['L2', 'L3', 'L4', 'L5']);
  assert.equal(one.listing, 'L1');
  assert.deepEqual(other.evidence, []);
});

test('rejects orphan, duplicate, unpinned, self-labeled or partial evidence', () => {
  assert.throws(() => registry(readme, [record, record]), /Duplicate/);
  for (const patch of [
    { url: 'https://absent.example/' }, { level: 'L5' }, { version: 'latest' },
    { integration: { ...integration, profile: 'latest' } },
    { integration: { ...integration, profile: 'Governed Read@HEAD' } },
    { limits: ' ' }, { review: null }, { review: { ...record.review, date: '2026-02-30' } },
    { review: { ...record.review, decision: 'https://example.org/approval' } },
    { integration: { ...integration, code: 'file:///local' } },
    { conformance }, { integration, independent }, { integration, conformance: null }
  ]) assert.throws(() => registry(readme, [{ ...record, ...patch }]));
});

test('both runs must finish cleanly with positive counts and no failures or skips', () => {
  for (const key of ['conformance', 'independent']) {
    for (const patch of [
      { skipped: 1 }, { failed: 1 }, { passed: 0 }, { passed: 1.5 }, { exitCode: 1 }, { exitCode: null }
    ]) assert.throws(() => registry(readme, [{ ...complete, [key]: { ...complete[key], ...patch } }]));
  }
});

test('independent evidence cannot reuse the author, organization or report', () => {
  for (const patch of [
    { verifier: '@reviewer' }, { affiliation: 'REVIEW TEAM' }, { affiliation: 'project' },
    { report: conformance.report + '#rerun' }, { report: conformance.report + '?utm_source=test' },
    { passed: 1 }, { disclosure: '' }
  ]) assert.throws(() => registry(readme, [{ ...complete, independent: { ...independent, ...patch } }]));
});

test('report identity ignores tracking and query ordering but preserves a distinct run ID', () => {
  const run = (query) => registry(readme, [{
    ...complete, conformance: { ...conformance, report: url + 'run?id=1&suite=a' },
    independent: { ...independent, report: url + 'run?' + query }
  }]);
  assert.throws(() => run('suite=a&UTM_medium=post&id=1#copy'), /separate rerun/);
  assert.equal(run('suite=a&id=2')[0].evidence[0].level, 'L5');
});

test('the checked-in registry builds with scoped evidence and both affiliated entries', () => {
  const entries = readRegistry();
  for (const name of ['GoogleSQL.com', 'ODAP Gateway']) {
    assert.equal(entries.find((entry) => entry.name === name)?.maintainerAffiliation, 'disclosed');
  }
  assert.equal(entries.filter((entry) => entry.name === 'Wren AI').length, 1);
  assert(entries.every((item) => item.listing === 'L1'));
});

test('all registry form links resolve to a named repository template', () => {
  for (const page of ['README.md', 'registry/README.md']) {
    const markdown = fs.readFileSync(new URL('../' + page, import.meta.url), 'utf8');
    const names = new Set([...markdown.matchAll(/issues\/new\?template=([\w.-]+)/g)].map((m) => m[1]));
    assert.equal(names.size, 3);
    for (const name of names) {
      const form = fs.readFileSync(new URL('../.github/ISSUE_TEMPLATE/' + name, import.meta.url), 'utf8');
      assert.match(form, /^---\r?\nname: .+\r?\nabout: .+\r?\ntitle: .+\r?\n---\r?\n/);
    }
  }
});
