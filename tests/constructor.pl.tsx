import { test, expect } from '@playwright/test';

// test.describe('add ingredients to constructor works correctly', function () {

// });

test('Запись в Har ингредиентов', async ({ page }) => {
  await page.routeFromHAR('./tests/hars/ingredients.har', {
    url: '**/api/ingredients',
    update: false,
  });

  await page.goto('/');

  await expect(page.getByTestId('ingredients-list')).toBeVisible();
});
