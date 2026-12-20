// AI-assisted product test excerpt from CalcuVi, source revision cf52aaafd6f1.
// Source: tests/e2e/percentage.spec.ts. Selected for public portfolio; private dependencies are not included.
// Archive example: not executed by this repository's CI.

import { test, expect, type Page } from '@playwright/test';
import en from '../../messages/en.json' with { type: 'json' };
import tr from '../../messages/tr.json' with { type: 'json' };

// Migrated from the former Vite package fixture: every assertion of that test
// now runs on the real static page (EN/TR × desktop / Pixel 7 projects).

async function open(page: Page, locale: 'en' | 'tr') {
  const messages = (locale === 'en' ? en : tr).Percentage;
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`/${locale}/math/percentage-calculator/`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    (locale === 'en' ? en : tr).Seo.percentage.h1,
  );
  return messages;
}

async function audit(page: Page) {
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' });
  expect(
    await page.evaluate(
      async () =>
        (
          await (
            window as unknown as {
              axe: { run: (o: unknown) => Promise<{ violations: unknown[] }> };
            }
          ).axe.run({
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
          })
        ).violations,
    ),
  ).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
}

for (const locale of ['en', 'tr'] as const) {
  const dec = (text: string) =>
    locale === 'tr' ? text.replace('.', ',') : text;

  test(`${locale}: four error types, first mode, keyboard, focus and stale result`, async ({
    page,
  }) => {
    const t = await open(page, locale);
    await audit(page);
    const calculate = page.getByRole('button', {
      name: t.calculate,
      exact: true,
    });
    const percent = page.getByLabel(t.fields.percent, { exact: true });
    const whole = page.getByLabel(t.fields.base, { exact: true });
    const summary = page.locator('main .form-error-summary[role="alert"]');
    const errors = page.locator('main .field-error');

    await calculate.focus();
    await page.keyboard.press('Enter');
    await expect(summary).toHaveText(t.invalid);
    await expect(errors).toHaveText([t.errors.required, t.errors.required]);
    await expect(percent).toBeFocused();
    await expect(percent).toHaveAttribute('aria-invalid', 'true');

    await percent.fill('1e2');
    await whole.fill(locale === 'en' ? '1,5' : '1.5');
    await calculate.click();
    await expect(errors).toHaveText([t.errors.invalid, t.errors.invalid]);

    await percent.fill(dec('0.1234567890123'));
    await whole.fill('1000000000001');
    await calculate.click();
    await expect(errors).toHaveText([t.errors.range, t.errors.range]);
    await audit(page);

    // Surrounding spaces and one % sign in a percentage field are ignored.
    await percent.fill(` ${locale === 'tr' ? '%20' : '20%'} `);
    await whole.fill('150');
    await calculate.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('.primary-result-value')).toHaveText('30');
    await expect(
      page.getByRole('heading', { name: t.resultTitle, exact: true }),
    ).toBeFocused();
    await expect(page.getByText(t.exactNote, { exact: true })).toBeVisible();
    await expect(
      page.getByText('150 × 20 / 100 = 30', { exact: true }),
    ).toBeVisible();
    // Input and result share one view.
    await expect(percent).toBeVisible();
    await expect(percent).toHaveValue(` ${locale === 'tr' ? '%20' : '20%'} `);
    await audit(page);

    // Any change removes the previous result.
    await whole.fill('151');
    await expect(page.locator('.primary-result-value')).toHaveCount(0);

    await page
      .getByRole('combobox', { name: t.mode })
      .selectOption('what-percent');
    await page.getByLabel(t.fields.part, { exact: true }).fill('10');
    await page.getByLabel(t.fields.whole, { exact: true }).fill('0');
    await calculate.click();
    await expect(errors).toHaveText([t.errors.nonzero]);
    await expect(
      page.getByLabel(t.fields.whole, { exact: true }),
    ).toBeFocused();
  });
}
