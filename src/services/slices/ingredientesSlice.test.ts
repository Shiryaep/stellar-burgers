import reducer, { getIngredients } from './ingredientsSlice';

import type { TIngredient } from '@/utils/types';

const mockIngredients: TIngredient[] = [
  {
    _id: '1',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: 'bun.png',
    image_mobile: 'bun-mobile.png',
    image_large: 'bun-large.png',
  },
  {
    _id: '2',
    name: 'Биокотлета из марсианской Магнолии',
    type: 'main',
    proteins: 420,
    fat: 142,
    carbohydrates: 242,
    calories: 4242,
    price: 424,
    image: 'main.png',
    image_mobile: 'main-mobile.png',
    image_large: 'main-large.png',
  },
];

describe('ingredientsSlice reducer', () => {
  it('неизвестный экшен -> state = undefined -> должен вернуть initialState', () => {
    const result = reducer(undefined, { type: 'UNKNOWN' });
    expect(result).toEqual({
      ingredients: [],
      isLoading: true,
      errors: null,
    });
  });

  it('getIngredients.pending -> должен установить isLoading = true и сбросить errors', () => {
    const prevState = {
      ingredients: mockIngredients,
      isLoading: false,
      errors: { message: 'старая ошибка' } as never,
    };
    const action = { type: getIngredients.pending.type };
    const result = reducer(prevState, action);

    expect(result.isLoading).toBe(true);
    expect(result.errors).toBeNull();
    expect(result.ingredients).toEqual(mockIngredients);
  });

  it('getIngredients.fulfilled -> должен записать данные и isLoading = false', () => {
    const prevState = {
      ingredients: [],
      isLoading: true,
      errors: null,
    };
    const action = {
      type: getIngredients.fulfilled.type,
      payload: mockIngredients,
    };
    const result = reducer(prevState, action);

    expect(result.isLoading).toBe(false);
    expect(result.errors).toBeNull();
    expect(result.ingredients).toEqual(mockIngredients);
  });

  it('getIngredients.rejected -> должен записать ошибку и isLoading = false', () => {
    const prevState = {
      ingredients: [],
      isLoading: true,
      errors: null,
    };
    const action = {
      type: getIngredients.rejected.type,
      error: { message: 'Network Error' },
    };
    const result = reducer(prevState, action);

    expect(result.isLoading).toBe(false);
    expect(result.errors).toEqual({ message: 'Network Error' });
  });
});
