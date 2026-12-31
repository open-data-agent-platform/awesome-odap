import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { marked } from 'marked';
import { assessCandidate, CLAUSES, DIMENSIONS, GATES } from '../tools/rubric-v2.mjs';
import { assessDeliveryCandidate, RUBRIC_VERSION } from '../tools/rubric-v2-draft2.mjs';

const gates = Object.freeze(Object.fromEntries(GATES.map((id) => [id, 'PASS'])));
const input = Object.freeze({
  scores: Object.freeze(Object.fromEntries(CLAUSES.map((id) => [id, 5]))),
  assessmentKind: 'end-to-end',
  monetaryCoverage: 'verified',
  gates,
});

test('all gate pairs preserve failures, then uncertainty, without changing maturity', () => {
  const states = ['PASS', 'NE', 'FAIL'];
  const statuses = ['CRITERIA_MET', 'INCOMPLETE', 'BLOCKED'];
  for (const id of GATES) {
    for (const [a, baseline] of states.entries()) {
      for (const [b, delivery] of states.entries()) {
        const before = { ...gates, [id]: baseline };
        const after = { ...gates, [id]: delivery };
        const result = assessDeliveryCandidate({ ...input, gates: before }, after);
        const priority = Math.max(a, b);
        assert.deepEqual(result.baselineGates, before);
        assert.deepEqual(result.deliveryGates, after);
        assert.deepEqual(result.effectiveGates, { ...gates, [id]: states[priority] });
        assert.equal(result.candidateStatus, statuses[priority]);
        assert.deepEqual(result.failedGates, priority === 2 ? [id] : []);
        assert.deepEqual(result.unassessedGates, priority === 1 ? [id] : []);
        assert.equal(result.total, 25);
      }
    }
  }
});

test('neither stage can hide invalid evidence or accept a registry label as a gate', () => {
  const failed = { ...gates, 'G-GATE': 'FAIL' };
  const { 'G-GATE': omitted, ...missing } = gates;
  assert.equal(omitted, 'PASS');
  for (const invalid of [null, undefined, [], missing, { ...gates, extra: 'NE' },
    { ...gates, 'G-GATE': 'L5' }, Object.create(gates)]) {
    assert.throws(() => assessDeliveryCandidate({ ...input, gates: failed }, invalid), TypeError);
    assert.throws(() => assessDeliveryCandidate({ ...input, gates: invalid }, failed), TypeError);
  }
  assert.throws(() => assessDeliveryCandidate({ ...input, registryLevel: 5 }, gates), TypeError);
});

test('candidate version and scope stay separate from certification and draft.1', () => {
  assert.equal(assessCandidate(input).rubricVersion, '2.0-draft.1');
  const assess = (overrides) => assessDeliveryCandidate({ ...input, ...overrides }, gates);
  const result = assess({ scores: { ...input.scores, 'S2.1': 3 } });
  assert.equal(result.rubricVersion, '2.0-draft.2');
  assert.equal(result.total, 24.5);
  assert.equal(result.isAdoptedStandard, false);
  assert.equal(result.isCertification, false);
  assert.equal(result.evidenceVerifiedByCalculator, false);
  assert.equal(assess({ assessmentKind: 'component' }).candidateStatus, 'CAPABILITY_ONLY');
  assert.equal(assess({ monetaryCoverage: 'unverified' }).candidateStatus, 'INCOMPLETE');
  assert.equal(assess({ scores: { ...input.scores, 'S2.1': 'NE' } }).total, null);
});

function doc(path) {
  return fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
}

function rows(text, heading) {
  const table = marked.lexer(text).find((t) => t.type === 'table' && t.header[0].text === heading);
  assert(table, heading);
  return table.rows.map((row) => row.map((cell) => cell.text));
}

test('public proposal covers five Musts, matching gates and all current registry levels', () => {
  const draft = doc('docs/rubric-v2.0-draft.2.md');
  assert(draft.includes('v' + RUBRIC_VERSION));
  const chinese = doc('docs/rubric-v2.0-draft.2.zh-CN.md');
  assert(draft.includes('NOT ADOPTED'));
  assert(chinese.includes('v' + RUBRIC_VERSION) && chinese.includes('尚未生效'));
  const first = ([name]) => name;
  assert.deepEqual(rows(draft, 'Must').map(first), Object.keys(DIMENSIONS));
  const amendments = rows(draft, 'Gate');
  assert.deepEqual(amendments.map(first), GATES);
  amendments.forEach(([, ids], i) => {
    for (const id of ids.split(', ')) assert(Object.values(DIMENSIONS)[i].includes(id), id);
  });
  assert.deepEqual(rows(draft, 'Level').map(first), rows(doc('registry/README.md'), 'Label').map(first));
  for (const name of ['methodology-review', 'score-challenge']) {
    assert(doc('.github/ISSUE_TEMPLATE/' + name + '.md').startsWith('---'));
  }
});
