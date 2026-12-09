import reducer, {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor,
} from './constructorSlice';
import { createOrder } from './ordersSlice';

import type { TConstructorIngredient, TIngredient } from '@/utils/types';

const bun: TIngredient = {
  _id: 'bun-1',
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
};

const main: TIngredient = {
  _id: 'main-1',
  name: 'Биокотлета',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: 'main.png',
  image_mobile: 'main-mobile.png',
  image_large: 'main-large.png',
};

const sauce: TIngredient = {
  ...main,
  _id: 'sauce-1',
  name: 'Соус Spicy-X',
  type: 'sauce',
};

const bunWithId: TConstructorIngredient = { ...bun, id: 'id-bun' };
const mainWithId: TConstructorIngredient = { ...main, id: 'id-main' };
const sauceWithId: TConstructorIngredient = { ...sauce, id: 'id-sauce' };

describe('constructorSlice reducer', () => {
  it('неизвестный экшен -> state = undefined -> должен вернуть initialState', () => {
    const result = reducer(undefined, { type: 'UNKNOWN' });
    expect(result).toEqual({ bun: null, ingredients: [] });
  });

  it('addIngredient (булочка) -> должен установить bun', () => {
    const action = addIngredient(bun);
    const result = reducer(undefined, action);

    expect(result.bun).not.toBeNull();
    expect(result.bun?._id).toBe(bun._id);
    expect(result.bun?.id).toBeDefined();
    expect(result.ingredients).toEqual([]);
  });

  it('addIngredient (булочка на замену) -> должен заменить прежний bun', () => {
    const stateWithBun = { bun: bunWithId, ingredients: [mainWithId] };
    const anotherBun: TIngredient = { ...bun, _id: 'bun-2', name: 'Другая терминаторная булка T-1000' };

    const result = reducer(stateWithBun, addIngredient(anotherBun));

    expect(result.bun?._id).toBe('bun-2');
    expect(result.ingredients).toEqual([mainWithId]);
  });

  it('addIngredient (начинка) -> должен добавить начинку в ingredients', () => {
    const action = addIngredient(main);
    const result = reducer(undefined, action);

    expect(result.bun).toBeNull();
    expect(result.ingredients).toHaveLength(1);
    expect(result.ingredients[0]._id).toBe(main._id);
    expect(result.ingredients[0].id).toBeDefined();
  });

  it('removeIngredient -> должен удалить ингредиент по id', () => {
    const prevState = {
      bun: null,
      ingredients: [mainWithId, sauceWithId],
    };
    const action = removeIngredient('id-main');
    const result = reducer(prevState, action);

    expect(result.ingredients).toHaveLength(1);
    expect(result.ingredients[0].id).toBe('id-sauce');
  });

  it('moveIngredient (для трех) -> должен переставить первый элемент в конец', () => {
    const prevState = {
      bun: null,
      ingredients: [mainWithId, sauceWithId, bunWithId],
    };
    const action = moveIngredient({ indexFrom: 0, indexTo: 2 });
    const result = reducer(prevState, action);

    expect(result.ingredients.map((item) => item.id)).toEqual([
      'id-sauce',
      'id-bun',
      'id-main',
    ]);
  });

  it('moveIngredient с некорректным indexTo -> не должен менять состояние', () => {
    const prevState = {
      bun: null,
      ingredients: [mainWithId, sauceWithId],
    };
    const action = moveIngredient({ indexFrom: 0, indexTo: 5 });
    const result = reducer(prevState, action);

    expect(result.ingredients).toEqual([mainWithId, sauceWithId]);
  });

  it('clearConstructor -> должен сбросить состояние до init', () => {
    const prevState = {
      bun: bunWithId,
      ingredients: [mainWithId, sauceWithId],
    };
    const result = reducer(prevState, clearConstructor());

    expect(result).toEqual({ bun: null, ingredients: [] });
  });

  it('createOrder.fulfilled -> должен сбросить состояние до init', () => {
    const prevState = {
      bun: bunWithId,
      ingredients: [mainWithId, sauceWithId],
    };
    const action = { type: createOrder.fulfilled.type };
    const result = reducer(prevState, action);

    expect(result).toEqual({ bun: null, ingredients: [] });
  });
});
