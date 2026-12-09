import { expect, test } from '@playwright/test';

test.describe('Release Links & Alpha Disclosure', () => {
  test('renders direct APK links and alpha status disclosure', async ({ page }) => {
    await page.goto('./');
    const apkLinks = page.locator(
      'a[href="https://github.com/harvatechs/Noble/releases/download/v1.0.0-alpha/Noble-Browser-v1.0.0-alpha.apk"]',
    );
    expect(await apkLinks.count()).toBeGreaterThanOrEqual(2);
    await expect(page.locator('#alpha')).toContainText('Bridge Mode');
    await expect(page.locator('#alpha')).toContainText('Ladybird Native Mode');
  });
});
