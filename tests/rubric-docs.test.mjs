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
  assert(draft.includes('尚未生效'));
  assert(read('README.md').includes('**not adopted**'));
  assert(read('RUBRIC.md').includes('That proposal is not adopted'));
});

test('English and Chinese clause matrices match the calculator exactly', () => {
  const english = between(draft, '## Maturity Anchors', '## Calculation and Candidate Outcome');
  const chinese = between(draft, '## 中文：二十条成熟度锚点', '## 中文：算法与迁移');
  const pattern = /^\| ([OSGAC]\d\.\d) \|/gm;
  assert.deepEqual(rowIds(english, pattern), CLAUSES);
  assert.deepEqual(rowIds(chinese, pattern), CLAUSES);
});

test('English and Chinese gate matrices match the calculator exactly', () => {
  const english = between(draft, '## Critical Control Gates', '## Maturity Anchors');
  const chinese = between(draft, '## 中文：关键控制门槛', '## 中文：二十条成熟度锚点');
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
  assert.equal(digest(between(read('RUBRIC.md'), '**Status:**')), fixture.rubricV1Body);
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
