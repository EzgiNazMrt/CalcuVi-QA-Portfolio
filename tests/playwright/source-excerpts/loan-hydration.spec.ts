// AI-assisted product test excerpt from CalcuVi, source revision cf52aaafd6f1.
// Source: tests/e2e/loan-hydration.spec.ts. Selected for public portfolio; private dependencies are not included.
// Archive example: not executed by this repository's CI.

import { expect, test } from '@playwright/test';
import { copy as en } from '../../src/components/loan/messages.en';
import { copy as tr } from '../../src/components/loan/messages.tr';

for (const locale of ['en', 'tr'] as const) {
  const copy = locale === 'en' ? en : tr;
  const t = copy.ui;
  const path = `/${locale}/finance/loan-calculator/`;
  test(`${locale}: L-H01/02/03 gated session accepts the first rate selection`, async ({
    page,
    isMobile,
    browserName,
  }) => {
    let release!: () => void;
    let blocked!: () => void;
    const gate = new Promise<void>((resolve) => (release = resolve));
    const requested = new Promise<void>((resolve) => (blocked = resolve));
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (/hydration|hydrating/i.test(message.text()))
        errors.push(message.text());
    });
    await page.route('**/_next/static/chunks/**/*.js', async (route) => {
      blocked();
      await gate;
      await route.continue();
    });
    try {
      await page.goto(path, { waitUntil: 'commit' });
      await requested;
      const principal = page.getByLabel(t.principal, { exact: true });
      const rate = page.getByLabel(t.rate, { exact: true });
      const term = page.getByLabel(t.term, { exact: true });
      const unit = page.getByLabel(t.rateUnit, { exact: true });
      const termUnit = page.getByLabel(t.unit, { exact: true });
      const calculate = page.getByRole('button', {
        name: t.calculate,
        exact: true,
      });
      const clear = page.getByRole('button', { name: t.reset, exact: true });
      for (const control of [
        principal,
        rate,
        term,
        unit,
        termUnit,
        calculate,
        clear,
      ]) {
        await expect(control).toBeVisible();
        await expect(control).toBeDisabled();
      }
      const initial = locale === 'tr' ? 'monthly' : 'annual';
      await expect(unit).toHaveValue(initial);
      await expect(rate).toHaveAttribute(
        'placeholder',
        locale === 'tr'
          ? t.placeholders.monthlyRate
          : t.placeholders.annualRate,
      );
      // Real pointer and keyboard input cannot edit, focus or submit disabled controls.
      const box = await unit.boundingBox();
      expect(box).not.toBeNull();
      const x = box!.x + box!.width / 2;
      const y = box!.y + box!.height / 2;
      if (isMobile) await page.touchscreen.tap(x, y);
      else await page.mouse.click(x, y);
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      await expect(unit).not.toBeFocused();
      await expect(unit).toHaveValue(initial);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      release();
      for (const control of [
        principal,
        rate,
        term,
        unit,
        termUnit,
        calculate,
        clear,
      ])
        await expect(control).toBeEnabled();
      await principal.focus();
      // Safari's Tab skips buttons by default; Option+Tab reaches every control.
      const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
      for (const control of [rate, unit, term, termUnit, calculate, clear]) {
        await page.keyboard.press(tab);
        await expect(control).toBeFocused();
      }
      const selected = locale === 'tr' ? 'annual' : 'monthly';
      await unit.selectOption(selected);
      await expect(rate).toHaveValue('');
      await expect(rate).toHaveAttribute(
        'placeholder',
        locale === 'tr'
          ? t.placeholders.annualRate
          : t.placeholders.monthlyRate,
      );
      await principal.fill('10000');
      await rate.fill(locale === 'tr' ? '12' : '1');
      await term.fill('12');
      await calculate.click();
      await expect(
        page.getByRole('heading', { name: t.result, exact: true }),
      ).toBeFocused();
      await expect(page.locator('.primary-result-value')).toHaveText(
        locale === 'tr' ? '888,49' : '888.49',
      );
      await expect(page.locator('[data-loan-total-interest]')).toHaveText(
        locale === 'tr' ? '661,85' : '661.85',
      );
      await expect(page.locator('[data-loan-total-repayment]')).toHaveText(
        locale === 'tr' ? '10.661,85' : '10,661.85',
      );
      await expect(unit).toHaveValue(selected);
      await expect(rate).not.toHaveAttribute('aria-invalid', 'true');
      await page.getByText(`${t.showSchedule} (12)`, { exact: true }).click();
      await expect(
        page
          .getByRole('region', { name: t.schedule, exact: true })
          .locator('tbody tr'),
      ).toHaveCount(12);
      if (locale === 'en') {
        await unit.selectOption('annual');
        await expect(rate).toHaveValue('12');
        await expect(page.locator('.primary-result-value')).toHaveText(
          '888.49',
        );
      }
      await clear.click();
      await expect(principal).toBeFocused();
      await expect(principal).toHaveValue('');
      await expect(rate).toHaveValue('');
      await expect(unit).toHaveValue(initial);
      expect(errors).toEqual([]);
    } finally {
      release();
      await page.unrouteAll({ behavior: 'wait' });
    }
  });
}
