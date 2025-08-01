const { calculateOrderPrice, canAffordOrder, applyDiscount } =require('@src/services/orderService.js')

describe('calculateOrderPrice', () => {
  test('retourne le bon total pour deux produits', () => {
    const items = [
      { name: 'Latte', price: 3 },
      { name: 'Espresso', price: 2 },
    ];
    expect(calculateOrderPrice(items)).toBe(5);
  });

  test('retourne 0 pour une commande vide', () => {
    expect(calculateOrderPrice([])).toBe(0);
  });

  test('ignore les prix négatifs', () => {
    const items = [{ name: 'Bug', price: -10 }];
    expect(calculateOrderPrice(items)).toBe(0);
  });
});

describe('canAffordOrder', () => {
  test('should return false if user is null or undefined', () => {
    expect(canAffordOrder(null, 10)).toBe(false);
    expect(canAffordOrder(undefined, 10)).toBe(false);
  });

  test('should return false if user.credit is not a number', () => {
    expect(canAffordOrder({ credit: '10' }, 5)).toBe(false);
    expect(canAffordOrder({ credit: null }, 5)).toBe(false);
  });

  test('should return true if user has enough credit', () => {
    expect(canAffordOrder({ credit: 50 }, 30)).toBe(true);
    expect(canAffordOrder({ credit: 20 }, 20)).toBe(true);
  });

  test('should return false if user does not have enough credit', () => {
    expect(canAffordOrder({ credit: 10 }, 15)).toBe(false);
  });
});

describe('applyDiscount', () => {
  test('should return 0 if total is not a number or negative', () => {
    expect(applyDiscount(null)).toBe(0);
    expect(applyDiscount('abc')).toBe(0);
    expect(applyDiscount(-5)).toBe(0);
  });

  test('should apply 10% discount if total >= 20', () => {
    expect(applyDiscount(20)).toBeCloseTo(18);
    expect(applyDiscount(50)).toBeCloseTo(45);
  });

  test('should not apply discount if total < 20', () => {
    expect(applyDiscount(19.99)).toBe(19.99);
    expect(applyDiscount(0)).toBe(0);
  });
});
