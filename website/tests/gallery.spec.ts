import { expect, test } from '@playwright/test';

test.describe('Experience Gallery', () => {
  test('switches story content and screenshot on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('./');

    const spacesBtn = page.locator('[data-gallery-btn="spaces"]');
    const shieldsBtn = page.locator('[data-gallery-btn="shields"]');
    const navBtn = page.locator('[data-gallery-btn="navigation"]');
    const title = page.locator('[data-gallery-title]');
    const img = page.locator('#gallery-active-frame img');

    await expect(spacesBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(title).toContainText('A little space for everything.');

    await shieldsBtn.click();
    await expect(shieldsBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(spacesBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(title).toContainText('More control, within reach.');
    await expect(img).toHaveAttribute('src', /noble-shields/);

    await navBtn.click();
    await expect(navBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(title).toContainText('Built for your thumb.');
    await expect(img).toHaveAttribute('src', /noble-navigation/);
  });

  test('all feature content remains readable with JS disabled', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('./');
    await expect(page.locator('[data-gallery-sequential]')).toBeVisible();
    await expect(page.locator('[data-gallery-sequential] h3')).toHaveCount(3);
    await context.close();
  });
});
