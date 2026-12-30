import * as Haptics from 'expo-haptics';
import { memo } from 'react';
import { StyleSheet } from 'react-native';
import { Icon, Surface, Text, TouchableRipple } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

import type { CalculatorKey as CalculatorKeyValue } from '../../domain/calculator';

export type CalculatorKeyVariant = 'digit' | 'operator' | 'action';

export interface CalculatorKeyProps {
  value: CalculatorKeyValue;
  label?: string;
  icon?: string;
  variant: CalculatorKeyVariant;
  accessibilityLabel?: string;
  onPress: (value: CalculatorKeyValue) => void;
}

export const KEY_HEIGHT = 54;

export const CalculatorKey = memo(({ value, label, icon, variant, accessibilityLabel, onPress }: CalculatorKeyProps) => {
  const theme = useAppTheme();
  const isOperator = variant === 'operator';
  const backgroundColor = isOperator ? theme.colors.primaryContainer : theme.custom.surface;
  const contentColor = variant === 'digit' ? theme.colors.onSurface : theme.colors.primary;

  const handlePress = () => {
    void Haptics.selectionAsync();
    onPress(value);
  };

  return (
    <Surface elevation={0} style={[styles.key, { backgroundColor }]}>
      <TouchableRipple
        onPress={handlePress}
        style={styles.touchable}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel ?? label ?? value}
      >
        {icon ? (
          <Icon source={icon} size={24} color={contentColor} />
        ) : (
          <Text variant="headlineSmall" style={{ color: contentColor }}>
            {label ?? value}
          </Text>
        )}
      </TouchableRipple>
    </Surface>
  );
});

CalculatorKey.displayName = 'CalculatorKey';

const styles = StyleSheet.create({
  key: { flex: 1, height: KEY_HEIGHT, borderRadius: 14, overflow: 'hidden' },
  touchable: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
