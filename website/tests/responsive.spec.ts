import { expect, test } from '@playwright/test';

const viewports = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test.describe('Responsive Reflow & Privacy', () => {
  for (const vp of viewports) {
    test(`no horizontal overflow at ${vp.width}x${vp.height}`, async ({ page }) => {
      await page.setViewportSize(vp);
      await page.goto('./');
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(hasOverflow).toBe(false);
    });
  }

  test('zero external network requests on initial load', async ({ page }) => {
    const externalUrls: string[] = [];
    page.on('request', (req) => {
      const url = req.url();
      if (!url.startsWith('http://127.0.0.1') && !url.startsWith('data:')) {
        externalUrls.push(url);
      }
    });
    await page.goto('./');
    await page.waitForLoadState('networkidle');
    expect(externalUrls).toEqual([]);
  });
});
