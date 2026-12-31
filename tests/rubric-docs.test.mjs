import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { CLAUSES, GATES, RUBRIC_VERSION } from '../tools/rubric-v2.mjs';

const root = new URL('../', import.meta.url);
const read = (name) => fs.readFileSync(new URL(name, root), 'utf8').replace(/\r\n/g, '\n');
const digest = (value) => createHash('sha256').update(value).digest('hex');
const fixture = JSON.parse(read('tests/fixtures/historical-baseline.json'));
const draft = read('docs/rubric-v2.0-draft.md');
const chineseDraft = read('docs/rubric-v2.0-draft.zh-CN.md');
const template = read('docs/assessment-record-template.md');

function between(text, start, end) {
  const from = text.indexOf(start);
  const to = end === undefined ? text.length : text.indexOf(end, from + start.length);
  assert(from >= 0 && to > from, `Missing section: ${start}`);
  return text.slice(from, to);
}

function rowIds(text, expression) {
  return [...text.matchAll(expression)].map((match) => match[1]);
}

test('candidate version and non-adoption state are explicit', () => {
  assert(draft.includes(`v${RUBRIC_VERSION}`));
  assert(draft.includes('NOT ADOPTED'));
  assert(chineseDraft.includes('尚未生效'));
  assert(read('README.md').includes('**not adopted**'));
  assert(read('RUBRIC.md').includes('That proposal is not adopted'));
});

test('English and Chinese clause matrices match the calculator exactly', () => {
  const english = between(draft, '## Maturity Anchors', '## Calculation and Candidate Outcome');
  const chinese = between(chineseDraft, '## 二十条成熟度锚点', '## 算法与迁移');
  const pattern = /^\| ([OSGAC]\d\.\d) \|/gm;
  assert.deepEqual(rowIds(english, pattern), CLAUSES);
  assert.deepEqual(rowIds(chinese, pattern), CLAUSES);
});

test('English and Chinese gate matrices match the calculator exactly', () => {
  const english = between(draft, '## Critical Control Gates', '## Maturity Anchors');
  const chinese = between(chineseDraft, '## 关键控制门槛', '## 二十条成熟度锚点');
  const pattern = /^\| ([OSGAC]-GATE) \|/gm;
  assert.deepEqual(rowIds(english, pattern), GATES);
  assert.deepEqual(rowIds(chinese, pattern), GATES);
});

test('the blank template has twenty explicit NE scores and five NE gates', () => {
  assert.deepEqual(rowIds(template, /^\| ([OSGAC]\d\.\d) \| NE \|/gm), CLAUSES);
  assert.deepEqual(rowIds(template, /^\| ([OSGAC]-GATE) \| NE \|/gm), GATES);
  assert(template.includes('**unverified**'));
  assert(template.includes('unassigned'));
});

test('all calculator outcomes and decisive counterexamples are documented', () => {
  for (const status of ['BLOCKED', 'CAPABILITY_ONLY', 'INCOMPLETE', 'BELOW_THRESHOLD', 'CRITERIA_MET']) {
    assert(draft.includes(status), status);
  }
  for (const value of ['5,1,5,5', '5,5,5,3', '1,1,3,5', '22.5', '2.5']) {
    assert(draft.includes(value), value);
  }
});

test('memory is optional and absent from the required-capability list', () => {
  const definition = read('docs/definition.md');
  assert(!/memory/i.test(between(definition, '## Required Capabilities', '## Optional Architecture Enhancements')));
  assert(/Persistent memory/.test(between(definition, '## Optional Architecture Enhancements')));
  assert(read('README.md').includes('not an entry criterion'));
});

test('v1.0 normative body is unchanged after the editorial notice', () => {
  // Rebuild the original bilingual body in its published order, including both separators.
  const english = between(read('RUBRIC.md'), '**Status:**');
  const chinese = between(read('RUBRIC.zh-CN.md'), '# 中文版');
  const footer = '\n---\n\n*ODAP Scoring Rubric';
  const boundary = english.lastIndexOf(footer);
  assert(boundary > 0);
  assert(chinese.includes('\n---\n\n*ODAP 评分细则'));
  const original = english.slice(0, boundary) + '\n---\n---\n\n' +
    chinese.slice(0, chinese.lastIndexOf('\n---\n')) + english.slice(boundary);
  assert.equal(digest(original), fixture.rubricV1Body);
});

test('the entire dated Landscape assessment section is unchanged', () => {
  const historical = between(read('docs/landscape.md'), '## Landscape v1.2', '## Layer 1:');
  assert.equal(digest(historical), fixture.historicalLandscapeSection);
});

test('published historical reports, image and integration evidence are unchanged', () => {
  for (const [name, expected] of Object.entries(fixture.files)) {
    const value = name.endsWith('.md') ? read(name) : fs.readFileSync(new URL(name, root));
    assert.equal(digest(value), expected, name);
  }
});

test('the reassessment register does not imply assigned reviewers or accepted scores', () => {
  const register = read('docs/reassessment-2026-12.md');
  assert(register.includes('No new scores or accepted assessments'));
  assert(register.includes('unassigned reviewer, no agreed date'));
  assert(register.includes('not adopted'));
  assert(register.includes('Agent-first cloud platforms'));
});

test('English and Chinese editions link to each other without mixing prose', () => {
  for (const file of [
    'README.md',
    'RUBRIC.md',
    'docs/assessment-record-template.md',
    'docs/reassessment-2026-12.md',
    'docs/rubric-v2.0-draft.2.md',
    'docs/rubric-v2.0-draft.md',
    'docs/score-review-2026-12.md',
    'registry/README.md'
  ]) {
    const name = file.split('/').at(-1);
    const zh = read(file.replace(/\.md$/, '.zh-CN.md'));
    assert.doesNotMatch(read(file), /\p{Script=Han}/u, file);
    assert.match(zh, /\p{Script=Han}/u, file);
    assert(read(file).includes('(' + name.replace(/\.md$/, '.zh-CN.md') + ')'), file);
    assert(zh.includes('(' + name + ')'), file);
  }
  const chinese = read('docs/assessment-record-template.zh-CN.md');
  assert.deepEqual(rowIds(chinese, /^\| ([OSGAC]\d\.\d) \| NE \|/gm), CLAUSES);
  assert.deepEqual(rowIds(chinese, /^\| ([OSGAC]-GATE) \| NE \|/gm), GATES);
});
