import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (name) => fs.readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');
const articles = ['devto', 'medium', 'hackernoon'].map((name) => `articles/${name}-open-data-agent-platform.md`);

test('current entry points distinguish optional memory and unpublished drafts', () => {
  assert(read('README.md').includes('Persistent Memory (optional)'));
  assert(read('README.md').includes('not a category requirement'));
  for (const file of articles) {
    assert(read(file).includes('Repository draft'));
    assert(read(file).includes('memory is optional'));
    assert(!read(file).includes('github.com/bestchatgpt8/awesome-odap'));
  }
  assert(read(articles[0]).includes('published: false'));
});

test('history notices appear before report downloads and link the unadopted draft', () => {
  for (const file of ['README.md', 'reports/README.md', 'reports/DATA_ROOM_COVER.md']) {
    const source = read(file);
    assert(source.includes('July 2026'));
    assert(source.includes('not adopted'));
    assert(source.includes('reassessment-2026-12.md'));
    assert(source.indexOf('July 2026') < source.indexOf('ODAP_Whitepaper_v1.0_English.pdf'));
  }
});

test('publishing guide targets the existing organization without repository creation', () => {
  const source = read('PUBLISHING.md');
  assert(source.includes('open-data-agent-platform/awesome-odap'));
  assert(!source.includes('gh repo create'));
  assert(!source.includes('github.com/bestchatgpt8/awesome-odap'));
  assert(source.includes('npm run check'));
});
