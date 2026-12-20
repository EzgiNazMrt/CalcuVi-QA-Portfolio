import { test, expect } from '@playwright/test';

// AI-assisted portable adaptation of the real Percentage browser regression.
// Run only against an explicitly approved test environment. No default production URL.
const baseURL = process.env.CALCUVI_TEST_URL;
const cases = [
  { locale: 'en', heading: 'Percentage Calculator', percent: 'Percentage (%)', whole: 'Whole value', calculate: 'Calculate', result: 'Result' },
  { locale: 'tr', heading: 'Yüzde Hesaplama', percent: 'Yüzde (%)', whole: 'Ana sayı', calculate: 'Hesapla', result: 'Sonuç' },
] as const;
for (const t of cases) {
  test(`${t.locale}: correct result and stale-result invalidation`, async ({ page }) => {
    test.skip(!baseURL, 'Set CALCUVI_TEST_URL to an approved test environment.');
    await page.goto(new URL(`/${t.locale}/math/percentage-calculator/`, baseURL!).href);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(t.heading);
    await page.getByLabel(t.percent, { exact: true }).fill('20');
    const whole = page.getByLabel(t.whole, { exact: true });
    await whole.fill('150');
    await page.getByRole('button', { name: t.calculate, exact: true }).click();
    await expect(page.locator('.primary-result-value')).toHaveText('30');
    await expect(page.getByRole('heading', { name: t.result, exact: true })).toBeFocused();
    await whole.fill('151');
    await expect(page.locator('.primary-result-value')).toHaveCount(0);
  });
}
