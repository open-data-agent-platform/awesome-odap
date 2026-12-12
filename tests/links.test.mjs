import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkMarkdownLinks } from '../tools/check-links.mjs';

function fixture(t, source, extras = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'odap-links-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const [file, contents] of Object.entries({ 'README.md': source, ...extras })) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, contents);
  }
  return root;
}

test('Markdown links support reference syntax, duplicate headings and Unicode anchors', (t) => {
  const root = fixture(t, '# Hello\n# Hello\n## 中文\n[one](#hello) [two](#hello-1) [cn](#中文) [ref][x]\n\n[x]: docs/a.md#code-value\n', {
    'docs/a.md': '# `Code` value\n',
  });
  const result = checkMarkdownLinks(root, ['README.md', 'docs/a.md']);
  assert.deepEqual(result.errors, []);
  assert.equal(result.localLinks, 4);
});

test('HTML images, explicit anchors, encoded paths and root paths are checked', (t) => {
  const root = fixture(t, '<img src="assets/pic.png">\n<a id="manual"></a>\n\n[x](#manual) [doc](/docs/a%20b.md?raw=1#target)\n', {
    'assets/pic.png': 'synthetic asset', 'docs/a b.md': '# Target\n',
  });
  const result = checkMarkdownLinks(root, ['README.md']);
  assert.deepEqual(result.errors, []);
  assert.equal(result.localLinks, 3);
});

test('missing Markdown, HTML-image targets and anchors fail', (t) => {
  const root = fixture(t, '[bad](missing.md) [anchor](#missing)\n<img src="missing.png">\n');
  assert.equal(checkMarkdownLinks(root, ['README.md']).errors.length, 3);
});

test('case mistakes are rejected even on a case-insensitive filesystem', (t) => {
  const root = fixture(t, '[wrong](docs/a.md)\n', { 'docs/A.md': '# A\n' });
  assert.equal(checkMarkdownLinks(root, ['README.md']).errors.length, 1);
});

test('code examples are not treated as active links', (t) => {
  const root = fixture(t, '```md\n[example](missing.md)\n```\n`[inline](missing.md)`\n');
  const result = checkMarkdownLinks(root, ['README.md']);
  assert.deepEqual(result.errors, []);
  assert.equal(result.localLinks, 0);
});

test('external links are classified without a network request', (t) => {
  const root = fixture(t, '[web](https://example.invalid/no-service) [mail](mailto:maintainer@example.invalid)\n');
  const result = checkMarkdownLinks(root, ['README.md']);
  assert.deepEqual(result.errors, []);
  assert.equal(result.externalLinks, 2);
});

test('out-of-root and unsupported scheme targets fail', (t) => {
  const root = fixture(t, '[outside](../outside.md) <a href="file:///outside.md">file</a>\n');
  assert.equal(checkMarkdownLinks(root, ['README.md']).errors.length, 2);
});

test('directory links resolve README anchors', (t) => {
  const root = fixture(t, '[ok](docs/#target) [bad](docs/#absent)\n', { 'docs/README.md': '# Target\n' });
  const result = checkMarkdownLinks(root, ['README.md']);
  assert.equal(result.localLinks, 2);
  assert.equal(result.errors.length, 1);
});
