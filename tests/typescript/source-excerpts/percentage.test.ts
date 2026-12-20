// AI-assisted product test excerpt from CalcuVi, source revision cf52aaafd6f1.
// Source: tests/unit/percentage.test.ts. Selected for public portfolio; private dependencies are not included.
// Archive example: not executed by this repository's CI.

import { describe, expect, it } from 'vitest';
import { calculate, resultSchema } from '@/calculators/percentage';

const exact = (result: { numerator: string; denominator: string }) => [
  result.numerator,
  result.denominator,
];

describe('percentage engine: independent fixed examples', () => {
  it.each([
    [{ mode: 'percentage-of', percent: '20', base: '150' }, '30', '1'],
    [{ mode: 'percentage-of', percent: '0.1', base: '0.2' }, '1', '5000'],
    [{ mode: 'percentage-of', percent: '125', base: '-80' }, '-100', '1'],
    [{ mode: 'percentage-of', percent: '0', base: '0' }, '0', '1'],
    [{ mode: 'what-percent', part: '50', whole: '200' }, '25', '1'],
    [{ mode: 'what-percent', part: '1', whole: '3' }, '100', '3'],
    [{ mode: 'what-percent', part: '1', whole: '300000000' }, '1', '3000000'],
    [{ mode: 'reverse-percentage', part: '30', percent: '20' }, '150', '1'],
    [{ mode: 'reverse-percentage', part: '0', percent: '-20' }, '0', '1'],
    [
      {
        mode: 'increase-decrease',
        base: '2000',
        percent: '12.5',
        direction: 'increase',
      },
      '2250',
      '1',
    ],
    [
      {
        mode: 'increase-decrease',
        base: '200',
        percent: '15',
        direction: 'decrease',
      },
      '170',
      '1',
    ],
    // Decreasing by more than 100% is allowed and gives a negative value.
    [
      {
        mode: 'increase-decrease',
        base: '200',
        percent: '150',
        direction: 'decrease',
      },
      '-100',
      '1',
    ],
  ])('%j', (input, numerator, denominator) => {
    const result = calculate(input);
    expect(exact(result.primary)).toEqual([numerator, denominator]);
    expect(resultSchema.safeParse(result).success).toBe(true);
  });
});
