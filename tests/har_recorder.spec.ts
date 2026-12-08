//import { test, expect } from '@playwright/test';

// test.describe('add ingredients to constructor works correctly', function () {

// });

// РАСКОММЕНТИРОВАТЬ, ЕСЛИ ПОТРЕБУЕТСЯ ПЕРЕЗАПИСАТЬ HAR!
// НЕ ЗАБЫТЬ update перевести в TRUE!

// test('Запись в Har ингредиентов', async ({ page }) => {
//   await page.routeFromHAR('./tests/hars/ingredients.har', {
//     url: '**/api/ingredients',
//     update: false,
//   });

//   await page.goto('/');
//   await page.waitForTimeout(1000);

//   await expect(page.getByTestId('ingredients-list')).toBeVisible();
// });

// test('Запись в Har пользователя и заказа', async ({ page }) => {
//   await page.goto('/login');
//   await page.getByTestId('login-email-input').fill('Pashka_test@ya.ru');
//   await page.getByTestId('login-password-input').fill('123123');
//   await page.getByTestId('login-submit-button').click();
//   await expect(page).toHaveURL(/\/$/);

//   await page.routeFromHAR('./tests/hars/order.har', {
//     url: '**/api/orders',
//     update: false,
//   });

//   await page.routeFromHAR('./tests/hars/user.har', {
//     url: '**/api/auth/user',
//     update: false,
//   });

//   await page.goto('/');
//   await expect(page.getByTestId('ingredients-list')).toBeVisible();

//   const bunId = '643d69a5c3f7b9001cfa093c';
//   await page
//     .getByTestId(`ingredient-${bunId}`)
//     .getByTestId(`add-ingredient-${bunId}`)
//     .click();

//   const mainId = '643d69a5c3f7b9001cfa0941';
//   await page
//     .getByTestId(`ingredient-${mainId}`)
//     .getByTestId(`add-ingredient-${mainId}`)
//     .click();
//   await page
//     .getByTestId(`ingredient-${mainId}`)
//     .getByTestId(`add-ingredient-${mainId}`)
//     .click();

//   const sauceId = '643d69a5c3f7b9001cfa0944';
//   await page
//     .getByTestId(`ingredient-${sauceId}`)
//     .getByTestId(`add-ingredient-${sauceId}`)
//     .click();

//   const submitButton = page.getByTestId('order-submit-button');
//   await expect(submitButton).toBeEnabled();
//   await submitButton.click();

//   await expect(page.getByTestId('order-modal')).toBeVisible();
//   await expect(page.getByTestId('order-modal')).toContainText(/\d+/);

//   await page.waitForTimeout(1000);
// });
