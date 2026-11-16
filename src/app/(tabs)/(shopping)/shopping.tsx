import { SectionList } from 'react-native';

import EmptyShoppingList from '@/components/shopping/EmptyShoppingList';
import ShoppingProgress from '@/components/shopping/ShoppingProgress';
import useShoppingScreen from '@/hooks/useShoppingScreen';
import useThemeColors from '@/hooks/useThemeColors';

export default function ShoppingScreen() {
  const themeColors = useThemeColors();
  const { sections, hasShoppingItems, purchaseProgressLabel, extractItemKey, renderSectionHeader, renderShoppingItem } =
    useShoppingScreen();

  return (
    <SectionList
      contentInsetAdjustmentBehavior="automatic"
      style={{ backgroundColor: themeColors.groupedBackground }}
      contentContainerStyle={{ paddingBottom: 32 }}
      sections={sections}
      keyExtractor={extractItemKey}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={
        hasShoppingItems ? <ShoppingProgress purchaseProgressLabel={purchaseProgressLabel} /> : undefined
      }
      ListEmptyComponent={<EmptyShoppingList />}
      renderSectionHeader={renderSectionHeader}
      renderItem={renderShoppingItem}
    />
  );
}
