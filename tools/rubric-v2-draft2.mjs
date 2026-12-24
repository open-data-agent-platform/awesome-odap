import { assessCandidate, GATES } from './rubric-v2.mjs';

export const RUBRIC_VERSION = '2.0-draft.2';

function combine(baseline, delivery) {
  if (baseline === 'FAIL' || delivery === 'FAIL') return 'FAIL';
  if (baseline === 'NE' || delivery === 'NE') return 'NE';
  return 'PASS';
}

export function assessDeliveryCandidate(input, deliveryGates) {
  // Validate both records before combining: a FAIL must not hide a malformed peer.
  assessCandidate(input);
  assessCandidate({ ...input, gates: deliveryGates });
  const effectiveGates = Object.fromEntries(GATES.map((id) => [
    id, combine(input.gates[id], deliveryGates[id]),
  ]));

  return {
    ...assessCandidate({ ...input, gates: effectiveGates }),
    rubricVersion: RUBRIC_VERSION,
    baselineGates: { ...input.gates },
    deliveryGates: { ...deliveryGates },
    effectiveGates,
  };
}
