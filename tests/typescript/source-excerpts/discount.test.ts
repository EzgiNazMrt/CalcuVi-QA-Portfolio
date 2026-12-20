// AI-assisted product test excerpt from CalcuVi, source revision cf52aaafd6f1.
// Source: tests/unit/discount.test.ts. Selected for public portfolio; private dependencies are not included.
// Archive example: not executed by this repository's CI.

import { describe, expect, it } from 'vitest';
import { calculate, inputSchema, resultSchema } from '@/calculators/discount';

const exact = (x: { numerator: string; denominator: string } | null) =>
  x && [x.numerator, x.denominator];
const issues = (raw: unknown) => {
  const parsed = inputSchema.safeParse(raw);
  return parsed.success ? null : parsed.error.issues.map((i) => i.message);
};
const sale = (original: string, rate: string) =>
  calculate({ mode: 'sale-price', original, rate });
const original = (salePrice: string, rate: string) =>
  calculate({ mode: 'original-price', sale: salePrice, rate });
const rateOf = (originalPrice: string, salePrice: string) =>
  calculate({ mode: 'rate', original: originalPrice, sale: salePrice });
const stacked = (originalPrice: string, rates: string[]) =>
  calculate({ mode: 'stacked', original: originalPrice, rates });

describe('discount engine: independent fixed examples per mode', () => {
  it.each([
    ['200', '15', ['170', '1'], ['30', '1']],
    ['99.99', '12.5', ['69993', '800'], ['9999', '800']],
    ['0', '100', ['0', '1'], ['0', '1']],
    ['80', '0', ['80', '1'], ['0', '1']],
    ['80', '100', ['0', '1'], ['80', '1']],
  ])('sale price of %s at %s%%', (o, r, s, saved) => {
    const result = sale(o, r);
    expect(exact(result.sale)).toEqual(s);
    expect(exact(result.saved)).toEqual(saved);
    expect(resultSchema.safeParse(result).success).toBe(true);
  });
  it('original price from the sale price', () => {
    expect(exact(original('170', '15').original)).toEqual(['200', '1']);
    expect(exact(original('170', '15').saved)).toEqual(['30', '1']);
    expect(exact(original('0', '50').original)).toEqual(['0', '1']);
    expect(exact(original('1', '0').original)).toEqual(['1', '1']);
    // 100% of a free item: every original price fits.
    const free = original('0', '100');
    expect(free).toMatchObject({
      status: 'indeterminate-original',
      original: null,
      saved: null,
    });
    expect(resultSchema.safeParse(free).success).toBe(true);
    expect(issues({ mode: 'original-price', sale: '5', rate: '100' })).toEqual([
      'discount.fullDiscountPositivePrice',
    ]);
  });
  it('discount rate from two prices', () => {
    expect(exact(rateOf('250', '200').rate)).toEqual(['20', '1']);
    expect(exact(rateOf('100', '100').rate)).toEqual(['0', '1']);
    expect(exact(rateOf('3', '2').rate)).toEqual(['100', '3']);
    const free = rateOf('0', '0');
    expect(free).toMatchObject({ status: 'indeterminate-rate', rate: null });
    expect(free.rate).not.toEqual({
      numerator: '0',
      denominator: '1',
      decimal: '0',
    });
    expect(resultSchema.safeParse(free).success).toBe(true);
    expect(issues({ mode: 'rate', original: '0', sale: '5' })).toEqual([
      'discount.zeroOriginalPositivePrice',
    ]);
    expect(issues({ mode: 'rate', original: '100', sale: '120' })).toEqual([
      'discount.salePriceAboveOriginal',
    ]);
  });
});
