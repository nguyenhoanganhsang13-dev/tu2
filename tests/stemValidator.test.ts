import { describe, expect, it } from 'vitest';
import { evaluateStemQualification, VALIDATOR_PRESETS } from '../src/logic/stemValidator';

describe('STEM Qualification Validator (Câu hỏi bảo vệ)', () => {
  it('approves connection when all 3 criteria and 2 safety/grade constraints pass', () => {
    const res = evaluateStemQualification(VALIDATOR_PRESETS[0].input);
    expect(res.verdict).toBe('qualified');
    expect(res.failedChecks).toHaveLength(0);
  });

  it('flags missing engineering design with real-world & interdisciplinary YCCĐ as integrated_only', () => {
    const res = evaluateStemQualification(VALIDATOR_PRESETS[1].input);
    expect(res.verdict).toBe('integrated_only');
    expect(res.failedChecks).toHaveLength(1);
  });

  it('rejects mechanical linking and unsafe/grade-mismatched connections', () => {
    const mech = evaluateStemQualification(VALIDATOR_PRESETS[2].input);
    expect(mech.verdict).toBe('rejected');
    expect(mech.failedChecks.length).toBeGreaterThanOrEqual(3);

    const unsafe = evaluateStemQualification(VALIDATOR_PRESETS[3].input);
    expect(unsafe.verdict).toBe('rejected');
    expect(unsafe.failedChecks.some((f) => f.includes('6V'))).toBe(true);
  });
});
