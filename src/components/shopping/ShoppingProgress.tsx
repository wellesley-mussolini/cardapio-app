import { Text } from 'react-native';

import useThemeColors from '@/hooks/useThemeColors';
import type { ShoppingProgressProps } from '@/types/components';

export default function ShoppingProgress({ purchaseProgressLabel }: ShoppingProgressProps) {
  const themeColors = useThemeColors();

  return (
    <Text
      style={{
        paddingHorizontal: 16,
        paddingTop: 8,
        fontSize: 15,
        color: themeColors.secondaryLabel,
        fontVariant: ['tabular-nums'],
      }}>
      {purchaseProgressLabel}
    </Text>
  );
}
