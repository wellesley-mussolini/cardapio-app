import formatPurchaseProgress from '@/utils/formatPurchaseProgress';

describe('formatPurchaseProgress', () => {
  it.each([
    [1, '1 de 7 comprado'],
    [0, '0 de 7 comprados'],
    [2, '2 de 7 comprados'],
  ])('formats %i purchased items out of 7 as "%s"', (purchasedCount, expectedProgress) => {
    expect(formatPurchaseProgress(purchasedCount, 7)).toBe(expectedProgress);
  });
});
