import { test, expect } from '@playwright/test';

// Убрал параллельное выполнение тестов
test.describe.configure({ mode: 'serial' });

const BUN_ID = '643d69a5c3f7b9001cfa093c';
const BUN_NAME = 'Краторная булка N-200i';
const MAIN_ID = '643d69a5c3f7b9001cfa0941';
const MAIN_NAME = 'Биокотлета из марсианской Магнолии';
const SAUCE_ID = '643d69a5c3f7b9001cfa0944';
const SAUCE_NAME = 'Соус традиционный галактический';
const EXPECTED_ORDER_NUMBER = 105939;

test.describe('Конструктор бургера', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('refreshToken', 'fake-refresh-token-for-tests');
      document.cookie = 'accessToken=fake-access-token-for-tests; path=/';
    });

    await page.routeFromHAR('./tests/hars/ingredients.har', {
      url: '**/api/ingredients',
      update: false,
    });
    await page.routeFromHAR('./tests/hars/order.har', {
      url: '**/api/orders',
      update: false,
    });
    await page.routeFromHAR('./tests/hars/user.har', {
      url: '**/api/auth/user',
      update: false,
    });
  });

  test('добавление булки и начинки в конструктор', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('ingredients-list')).toBeVisible();

    await page.getByTestId(`add-ingredient-${BUN_ID}`).click();
    await page.getByTestId(`add-ingredient-${MAIN_ID}`).click();

    const constructorTexts = page.locator('.constructor-element__text');

    await expect(constructorTexts.filter({ hasText: BUN_NAME })).toHaveCount(2);
    await expect(constructorTexts.filter({ hasText: MAIN_NAME })).toHaveCount(1);
    await expect(
      page.locator('.constructor-element__text', {
        hasText: MAIN_NAME,
      })
    ).toBeVisible();

    await expect(page.getByTestId('order-submit-button')).toBeEnabled();
  });

  test('модалка ингредиента открывается и закрывается', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('ingredients-list')).toBeVisible();

    const ingredientCard = page.getByTestId(`ingredient-${BUN_ID}`);

    await ingredientCard.locator('a').click();

    const modal = page.getByTestId('ingredient-modal');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText(BUN_NAME);

    await modal.getByRole('button', { name: 'Закрыть' }).locator('svg').click();
    await expect(modal).toBeHidden();

    // Закрытие не только крестиков, но и оверлеем
    await ingredientCard.locator('a').click();
    await expect(modal).toBeVisible();
    await page.getByTestId('modal-overlay').click({ position: { x: 5, y: 5 } });
    await expect(modal).toBeHidden();
  });

  test('создание заказа и очистка конструктора', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByTestId('ingredients-list')).toBeVisible();

    await page.getByTestId(`add-ingredient-${BUN_ID}`).click();
    await page.getByTestId(`add-ingredient-${MAIN_ID}`).click();
    await page.getByTestId(`add-ingredient-${MAIN_ID}`).click();
    await page.getByTestId(`add-ingredient-${SAUCE_ID}`).click();

    const constructorTexts = page.locator('.constructor-element__text');
    await expect(constructorTexts.filter({ hasText: BUN_NAME })).toHaveCount(2);
    await expect(constructorTexts.filter({ hasText: MAIN_NAME })).toHaveCount(2);
    await expect(constructorTexts.filter({ hasText: SAUCE_NAME })).toHaveCount(1);

    const submitButton = page.getByTestId('order-submit-button');
    await expect(submitButton).toBeEnabled();
    await submitButton.click();

    const orderModal = page.getByTestId('ingredient-modal');
    await expect(orderModal).toBeVisible();
    await expect(orderModal).toContainText(String(EXPECTED_ORDER_NUMBER));

    await orderModal.getByRole('button', { name: 'Закрыть' }).locator('svg').click();
    await expect(orderModal).toBeHidden();

    await expect(page.locator('text=Выберите булки').first()).toBeVisible();
    await expect(page.locator('text=Выберите начинку')).toBeVisible();
  });
});
