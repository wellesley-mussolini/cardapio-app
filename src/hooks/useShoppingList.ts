import * as Haptics from 'expo-haptics';
import { useCallback, useMemo, useState } from 'react';

import type { CategoryAisle, ShoppingItem, ShoppingSection } from '@/types/meal';

const AISLES_IN_STORE_ORDER: CategoryAisle[] = ['produce', 'butcher', 'grocery', 'bakery'];

const AISLE_TITLES: Record<CategoryAisle, string> = {
  produce: 'Hortifrúti',
  butcher: 'Açougue',
  grocery: 'Mercearia',
  bakery: 'Padaria',
};

const AMOUNT_COMPARISON_TOLERANCE = 1e-9;

function hasPurchasedEnough(purchasedAmount: number | undefined, shoppingItem: ShoppingItem) {
  return purchasedAmount !== undefined && purchasedAmount >= shoppingItem.totalAmount - AMOUNT_COMPARISON_TOLERANCE;
}

function keepPurchasesStillListed(
  purchasedAmountsByKey: ReadonlyMap<string, number>,
  shoppingItemsByKey: ReadonlyMap<string, ShoppingItem>,
) {
  const purchasesStillListed = [...purchasedAmountsByKey].filter(([itemKey]) => shoppingItemsByKey.has(itemKey));
  return purchasesStillListed.length === purchasedAmountsByKey.size
    ? purchasedAmountsByKey
    : new Map(purchasesStillListed);
}

function playPurchaseHaptic() {
  if (process.env.EXPO_OS === 'web') {
    return;
  }
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
}

export default function useShoppingList(shoppingItems: ShoppingItem[]) {
  const [purchasedAmountsByKey, setPurchasedAmountsByKey] = useState<ReadonlyMap<string, number>>(() => new Map());

  const shoppingItemsByKey = useMemo(
    () => new Map(shoppingItems.map((shoppingItem) => [shoppingItem.key, shoppingItem])),
    [shoppingItems],
  );

  const [previousShoppingItemsByKey, setPreviousShoppingItemsByKey] = useState(shoppingItemsByKey);
  if (previousShoppingItemsByKey !== shoppingItemsByKey) {
    setPreviousShoppingItemsByKey(shoppingItemsByKey);
    setPurchasedAmountsByKey((currentPurchasedAmounts) =>
      keepPurchasesStillListed(currentPurchasedAmounts, shoppingItemsByKey),
    );
  }

  const sections = useMemo<ShoppingSection[]>(
    () =>
      AISLES_IN_STORE_ORDER.map((category) => ({
        category,
        title: AISLE_TITLES[category],
        data: shoppingItems.filter((shoppingItem) => shoppingItem.category === category),
      })).filter((section) => section.data.length > 0),
    [shoppingItems],
  );

  const isChecked = useCallback(
    (itemKey: string) => {
      const shoppingItem = shoppingItemsByKey.get(itemKey);
      return shoppingItem !== undefined && hasPurchasedEnough(purchasedAmountsByKey.get(itemKey), shoppingItem);
    },
    [shoppingItemsByKey, purchasedAmountsByKey],
  );

  const toggleItem = useCallback(
    (itemKey: string) => {
      const shoppingItem = shoppingItemsByKey.get(itemKey);
      if (!shoppingItem) {
        return;
      }
      playPurchaseHaptic();
      setPurchasedAmountsByKey((currentPurchasedAmounts) => {
        const updatedPurchasedAmounts = new Map(currentPurchasedAmounts);
        if (hasPurchasedEnough(currentPurchasedAmounts.get(itemKey), shoppingItem)) {
          updatedPurchasedAmounts.delete(itemKey);
        } else {
          updatedPurchasedAmounts.set(itemKey, shoppingItem.totalAmount);
        }
        return updatedPurchasedAmounts;
      });
    },
    [shoppingItemsByKey],
  );

  const purchasedCount = useMemo(
    () => shoppingItems.filter((shoppingItem) => isChecked(shoppingItem.key)).length,
    [shoppingItems, isChecked],
  );

  return { sections, isChecked, toggleItem, purchasedCount, totalCount: shoppingItems.length };
}
