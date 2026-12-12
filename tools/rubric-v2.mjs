// Candidate arithmetic only: this does not verify evidence or certify products.
export const RUBRIC_VERSION = '2.0-draft.1';
export const DIMENSIONS = Object.freeze({
  Open: Object.freeze(['O1.1', 'O1.2', 'O1.3', 'O1.4']),
  Semantic: Object.freeze(['S2.1', 'S2.2', 'S2.3', 'S2.4']),
  Governed: Object.freeze(['G3.1', 'G3.2', 'G3.3', 'G3.4']),
  Auditable: Object.freeze(['A4.1', 'A4.2', 'A4.3', 'A4.4']),
  'Cost-controlled': Object.freeze(['C5.1', 'C5.2', 'C5.3', 'C5.4']),
});
export const CLAUSES = Object.freeze(Object.values(DIMENSIONS).flat());
export const GATES = Object.freeze(['O-GATE', 'S-GATE', 'G-GATE', 'A-GATE', 'C-GATE']);

function exactRecord(value, keys, label) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new TypeError(`${label} must be a record`);
  }
  const actual = Object.keys(value);
  if (actual.length !== keys.length || !keys.every((key) => Object.hasOwn(value, key))) {
    throw new TypeError(`${label} requires exactly: ${keys.join(', ')}`);
  }
}

export function assessCandidate(input) {
  exactRecord(input, ['scores', 'gates', 'assessmentKind', 'monetaryCoverage'], 'input');
  const { scores, gates, assessmentKind, monetaryCoverage } = input;
  exactRecord(scores, CLAUSES, 'scores');
  exactRecord(gates, GATES, 'gates');
  for (const clause of CLAUSES) {
    if (![1, 3, 5, 'NE'].includes(scores[clause])) {
      throw new TypeError(`${clause} must be 1, 3, 5 or NE`);
    }
  }
  for (const gate of GATES) {
    if (!['PASS', 'FAIL', 'NE'].includes(gates[gate])) {
      throw new TypeError(`${gate} must be PASS, FAIL or NE`);
    }
  }
  if (!['end-to-end', 'component'].includes(assessmentKind)) {
    throw new TypeError('assessmentKind must be end-to-end or component');
  }
  if (!['verified', 'unverified'].includes(monetaryCoverage)) {
    throw new TypeError('monetaryCoverage must be verified or unverified');
  }

  const unassessedClauses = CLAUSES.filter((id) => scores[id] === 'NE');
  const unassessedGates = GATES.filter((id) => gates[id] === 'NE');
  const failedGates = GATES.filter((id) => gates[id] === 'FAIL');
  const dimensionMeans = Object.fromEntries(Object.entries(DIMENSIONS).map(([name, ids]) => [
    name,
    ids.some((id) => scores[id] === 'NE')
      ? null
      : ids.reduce((sum, id) => sum + scores[id], 0) / ids.length,
  ]));
  const total = unassessedClauses.length > 0
    ? null
    : Object.values(dimensionMeans).reduce((sum, value) => sum + value, 0);

  // Known failures take precedence over incomplete evidence or component scope.
  let candidateStatus;
  if (failedGates.length > 0) candidateStatus = 'BLOCKED';
  else if (assessmentKind === 'component') candidateStatus = 'CAPABILITY_ONLY';
  else if (unassessedClauses.length > 0 || unassessedGates.length > 0 || monetaryCoverage !== 'verified') {
    candidateStatus = 'INCOMPLETE';
  } else if (Object.values(dimensionMeans).some((mean) => mean < 3)) {
    candidateStatus = 'BELOW_THRESHOLD';
  } else candidateStatus = 'CRITERIA_MET';

  return {
    rubricVersion: RUBRIC_VERSION,
    assessmentKind,
    monetaryCoverage,
    candidateStatus,
    dimensionMeans,
    total,
    coverage: { numericClauses: CLAUSES.length - unassessedClauses.length, allClauses: CLAUSES.length,
      knownGates: GATES.length - unassessedGates.length, allGates: GATES.length },
    unassessedClauses,
    unassessedGates,
    failedGates,
    isAdoptedStandard: false,
    isCertification: false,
    evidenceVerifiedByCalculator: false,
  };
}
