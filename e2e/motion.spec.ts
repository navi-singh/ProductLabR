import { test, expect } from '@playwright/test';

const ARTICLE = 'articles/insta360_x6/';
const GUIDE = 'best/360-cameras/';

test.describe('motion', () => {
  test('the review score counts up to the real value, which stays in accessible text', async ({
    page,
  }) => {
    await page.goto(ARTICLE);
    const score = page.locator('.text-5xl').filter({ visible: true }).first();
    const finalText = (await score.locator('.sr-only').textContent())?.trim();
    expect(finalText).toMatch(/^\d\.\d$/);

    await score.scrollIntoViewIfNeeded();
    await expect(score.locator('[aria-hidden="true"]')).toHaveText(finalText!, { timeout: 5000 });
    await expect(page.locator('html')).toHaveClass(/\bmotion\b/);
  });

  test('below-the-fold content stays hidden until it scrolls into view', async ({ page }) => {
    await page.goto(GUIDE);
    // Outlast the no-hydration fallback so a stray reveal-everything timer would show.
    await page.waitForTimeout(4500);
    const last = page.locator('[data-reveal]').last();
    await expect(last).not.toHaveAttribute('data-revealed', 'true');

    await last.scrollIntoViewIfNeeded();
    await expect(last).toHaveAttribute('data-revealed', 'true');
    await expect(last).toHaveCSS('opacity', '1');
  });
});

test.describe('reduced motion', () => {
  test('everything is visible immediately with final values', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(GUIDE);
    await expect(page.locator('html')).not.toHaveClass(/\bmotion\b/);
    const hidden = await page
      .locator('[data-reveal], [data-bar]')
      .evaluateAll(
        (items) => items.filter((item) => getComputedStyle(item).opacity === '0').length,
      );
    expect(hidden).toBe(0);
  });
});

test('server HTML carries final scores and no motion state before scripts run', async ({
  request,
}) => {
  // Dev mode hides the body until hydration, so assert the markup a no-JS client receives.
  const html = await (await request.get(ARTICLE)).text();
  const score = html.match(
    /text-5xl[^"]*"><span aria-hidden="true">([\d.]+)<\/span><span class="sr-only">([\d.]+)<\/span>/,
  );
  expect(score).not.toBeNull();
  expect(score![1]).toBe(score![2]);
  expect(html).not.toMatch(/<html[^>]*class="[^"]*\bmotion\b/);
});
