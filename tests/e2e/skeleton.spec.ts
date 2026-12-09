import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('skeleton：行、静态、页面与形状模式', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  await expect(basic.locator('.u-skeleton__row')).toHaveCount(3);
  await expect(basic.locator('.u-skeleton')).toHaveClass(/is-animated/);
  await captureStep(page, testInfo, '01-basic');

  const features = page.locator('#features');
  const rows = features.locator('.u-skeleton__row');
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toHaveCSS('width', '640px');
  await expect(rows.first()).toHaveCSS('height', '16px');
  await expect(features.locator('.u-skeleton')).not.toHaveClass(/is-animated/);
  await captureStep(page, testInfo, '02-features');

  const pageSkeleton = page.locator('#page .u-skeleton');
  await expect(pageSkeleton).toHaveClass(/has-shapes/);
  await expect(pageSkeleton).toHaveClass(/is-fullscreen/);
  await expect(pageSkeleton).toHaveAttribute('style', /height: 100dvh/);
  await captureStep(page, testInfo, '03-page');

  const shapes = page.locator('#shapes .u-skeleton');
  await expect(shapes.locator('.u-skeleton__shape--circle')).toHaveCount(1);
  await expect(shapes.locator('.u-skeleton__shape--rect')).toHaveCount(1);
  await expect(shapes.locator('.u-skeleton__shape--text')).toHaveCount(2);
  await captureStep(page, testInfo, '04-shapes');

  expect(errors).toEqual([]);
});
