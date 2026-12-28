import { test, expect } from '@playwright/test';

const words = ['apple', 'banana', 'mango', 'grape', 'orange', 'papaya', 'guava', 'kiwi'];

for (const word of words) {
  test(`shows the word ${word}`, async ({ page }) => {
    await page.setContent(`<h1>${word}</h1>`);
    await expect(page.getByRole('heading')).toHaveText(word);
  });
}
