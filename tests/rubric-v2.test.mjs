import test from 'node:test';
import assert from 'node:assert/strict';
import { assessCandidate, CLAUSES, DIMENSIONS, GATES, RUBRIC_VERSION } from '../tools/rubric-v2.mjs';

function record(score = 5) {
  return {
    scores: Object.fromEntries(CLAUSES.map((id) => [id, score])),
    gates: Object.fromEntries(GATES.map((id) => [id, 'PASS'])),
    assessmentKind: 'end-to-end',
    monetaryCoverage: 'verified',
  };
}

test('all strong clauses give 25 but never certification or evidence verification', () => {
  const result = assessCandidate(record());
  assert.equal(result.total, 25);
  assert.equal(result.candidateStatus, 'CRITERIA_MET');
  assert.equal(result.rubricVersion, RUBRIC_VERSION);
  assert.equal(result.isAdoptedStandard, false);
  assert.equal(result.isCertification, false);
  assert.equal(result.evidenceVerifiedByCalculator, false);
});

test('minimum complete maturity is an exact 3 per dimension, not full maturity', () => {
  const result = assessCandidate(record(3));
  assert.equal(result.total, 15);
  assert.equal(result.candidateStatus, 'CRITERIA_MET');
  assert(Object.values(result.dimensionMeans).every((value) => value === 3));
});

test('failed budget gate cannot be compensated by C mean 4 or high total', () => {
  const input = record();
  input.scores['C5.2'] = 1;
  input.gates['C-GATE'] = 'FAIL';
  const result = assessCandidate(input);
  assert.equal(result.dimensionMeans['Cost-controlled'], 4);
  assert.equal(result.total, 24);
  assert.equal(result.candidateStatus, 'BLOCKED');
  assert.deepEqual(result.failedGates, ['C-GATE']);
});

test('every gate is non-compensable', () => {
  for (const id of GATES) {
    const input = record();
    input.gates[id] = 'FAIL';
    assert.equal(assessCandidate(input).candidateStatus, 'BLOCKED', id);
  }
});

test('5,5,5,3 stays 4.5 in every dimension and totals 22.5', () => {
  const input = record();
  for (const ids of Object.values(DIMENSIONS)) input.scores[ids[3]] = 3;
  const result = assessCandidate(input);
  assert(Object.values(result.dimensionMeans).every((value) => value === 4.5));
  assert.equal(result.total, 22.5);
});

test('a 2.5 mean cannot round into the threshold in any dimension', () => {
  for (const [dimension, ids] of Object.entries(DIMENSIONS)) {
    const input = record();
    ids.forEach((id, index) => { input.scores[id] = [1, 1, 3, 5][index]; });
    const result = assessCandidate(input);
    assert.equal(result.dimensionMeans[dimension], 2.5);
    assert.equal(result.candidateStatus, 'BELOW_THRESHOLD');
  }
});

test('an NE in any clause removes the total rather than shrinking the denominator', () => {
  for (const id of CLAUSES) {
    const input = record();
    input.scores[id] = 'NE';
    const result = assessCandidate(input);
    assert.equal(result.total, null);
    assert.equal(result.candidateStatus, 'INCOMPLETE');
    assert.equal(result.coverage.numericClauses, 19);
    assert.equal(result.coverage.allClauses, 20);
    assert.deepEqual(result.unassessedClauses, [id]);
    assert(Object.values(result.dimensionMeans).includes(null));
  }
});

test('all unassessed clauses remain unknown, not zero or weak', () => {
  const result = assessCandidate(record('NE'));
  assert.equal(result.total, null);
  assert.equal(result.coverage.numericClauses, 0);
  assert(Object.values(result.dimensionMeans).every((value) => value === null));
});

test('each unresolved gate prevents a positive outcome even with arithmetic 25', () => {
  for (const id of GATES) {
    const input = record();
    input.gates[id] = 'NE';
    const result = assessCandidate(input);
    assert.equal(result.total, 25);
    assert.equal(result.candidateStatus, 'INCOMPLETE');
    assert.equal(result.coverage.knownGates, 4);
  }
});

test('unverified monetary exposure is incomplete despite claimed passing gates', () => {
  const input = record();
  input.monetaryCoverage = 'unverified';
  assert.equal(assessCandidate(input).candidateStatus, 'INCOMPLETE');
});

test('a component can never be promoted to end-to-end candidate criteria', () => {
  const input = record();
  input.assessmentKind = 'component';
  assert.equal(assessCandidate(input).candidateStatus, 'CAPABILITY_ONLY');
});

test('known failures remain visible alongside unknown evidence and component scope', () => {
  const input = record('NE');
  input.gates['G-GATE'] = 'FAIL';
  input.gates['S-GATE'] = 'NE';
  input.assessmentKind = 'component';
  input.monetaryCoverage = 'unverified';
  const result = assessCandidate(input);
  assert.equal(result.candidateStatus, 'BLOCKED');
  assert.equal(result.total, null);
  assert.deepEqual(result.failedGates, ['G-GATE']);
});

test('invalid scores, N/A and missing/extra clauses are rejected', () => {
  for (const invalid of [0, 2, 4, 6, NaN, Infinity, null, undefined, '5', 'N/A']) {
    const input = record();
    input.scores['O1.1'] = invalid;
    assert.throws(() => assessCandidate(input), TypeError);
  }
  const missing = record();
  delete missing.scores['O1.1'];
  assert.throws(() => assessCandidate(missing), TypeError);
  const extra = record();
  extra.scores['O1.5'] = 5;
  assert.throws(() => assessCandidate(extra), TypeError);
});

test('missing/extra gates and permissive aliases are rejected', () => {
  for (const invalid of [true, false, 'pass', 'N/A', 1, undefined]) {
    const input = record();
    input.gates['O-GATE'] = invalid;
    assert.throws(() => assessCandidate(input), TypeError);
  }
  const missing = record();
  delete missing.gates['O-GATE'];
  assert.throws(() => assessCandidate(missing), TypeError);
  const extra = record();
  extra.gates['OTHER-GATE'] = 'PASS';
  assert.throws(() => assessCandidate(extra), TypeError);
});

test('scope and cost coverage must be explicit and valid', () => {
  for (const field of ['assessmentKind', 'monetaryCoverage']) {
    for (const invalid of [undefined, null, '', true, 'unknown']) {
      const input = record();
      input[field] = invalid;
      assert.throws(() => assessCandidate(input), TypeError);
    }
    const input = record();
    delete input[field];
    assert.throws(() => assessCandidate(input), TypeError);
  }
  for (const input of [null, [], {}, record().scores]) {
    assert.throws(() => assessCandidate(input), TypeError);
  }
});

test('the calculator does not mutate the supplied assessment record', () => {
  const input = record();
  const original = structuredClone(input);
  Object.freeze(input.scores);
  Object.freeze(input.gates);
  Object.freeze(input);
  assessCandidate(input);
  assert.deepEqual(input, original);
});

test('exhaustive per-dimension combinations only yield 5 when all four clauses are 5', () => {
  for (const a of [1, 3, 5]) for (const b of [1, 3, 5]) {
    for (const c of [1, 3, 5]) for (const d of [1, 3, 5]) {
      const input = record();
      const values = [a, b, c, d];
      DIMENSIONS.Open.forEach((id, index) => { input.scores[id] = values[index]; });
      const result = assessCandidate(input);
      assert.equal(result.dimensionMeans.Open, (a + b + c + d) / 4);
      assert.equal(result.total === 25, values.every((value) => value === 5));
    }
  }
});
