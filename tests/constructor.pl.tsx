import { test, expect } from '@playwright/test';

// test.describe('add ingredients to constructor works correctly', function () {

// });

test('Запись в Har ингредиентов', async ({ page }) => {
  await page.routeFromHAR('./tests/hars/ingredients.har', {
    url: '**/api/ingredients',
    update: true,
  });

  await page.goto('/');

  await expect(page.getByTestId('ingredients-list')).toBeVisible();
});

test('Запись в Har пользователя и заказа', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('login-email-input').fill('Pashka_test@ya.ru');
  await page.getByTestId('login-password-input').fill('123123');
  await page.getByTestId('login-submit-button').click();
  await expect(page).toHaveURL(/\/$/);

  await page.routeFromHAR('./tests/hars/order.har', {
    url: '**/api/orders',
    update: true,
  });

  await page.routeFromHAR('./tests/hars/user.har', {
    url: '**/api/auth/user',
    update: true,
  });

  await page.goto('/');
  await expect(page.getByTestId('ingredients-list')).toBeVisible();

  const firstBun = page.locator('[data-testid^="ingredient-"]').first();
  await firstBun.locator('[data-testid^="add-ingredient-"]').click();

  const firstMain = page.locator('[data-testid^="ingredient-"]').nth(1);
  await firstMain.locator('[data-testid^="add-ingredient-"]').click();

  const submitButton = page.getByTestId('order-submit-button');
  await expect(submitButton).toBeEnabled();
  await submitButton.click();

  await expect(page.getByTestId('order-modal')).toBeVisible();
  await expect(page.getByTestId('order-modal')).toContainText(/\d+/);

  await page.waitForTimeout(1000);
});
