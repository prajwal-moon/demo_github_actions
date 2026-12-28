import { test, expect } from '@playwright/test';

const cases = [
  [1, 1, 2], [2, 3, 5], [4, 4, 8], [5, 7, 12],
  [10, 5, 15], [0, 9, 9], [20, 22, 42], [100, 1, 101],
];

for (const [a, b, sum] of cases) {
  test(`adds ${a} and ${b}`, async ({ page }) => {
    // A tiny page made inside the test, so no website is needed
    await page.setContent(`<p id="result">${a + b}</p>`);
    await expect(page.locator('#result')).toHaveText(String(sum));
  });
}
