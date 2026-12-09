import { expect, test } from '@playwright/test';

test.describe('Navigation & Disclosures', () => {
  test('renders single H1 and primary landmarks', async ({ page }) => {
    await page.goto('./');
    const h1s = page.locator('h1');
    await expect(h1s).toHaveCount(1);
    await expect(h1s).toContainText('A fresh engine for a quieter web.');
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  });

  test('mobile menu opens, closes on Escape, and restores focus', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('./');

    const toggle = page.locator('[data-menu-toggle]');
    const panel = page.locator('[data-mobile-nav]');

    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test('FAQ native details/summary toggle works', async ({ page }) => {
    await page.goto('./');
    const firstFaq = page.locator('.faq-item').first();
    const summary = firstFaq.locator('summary');
    await expect(firstFaq).not.toHaveAttribute('open', '');
    await summary.click();
    await expect(firstFaq).toHaveAttribute('open', '');
  });
});
