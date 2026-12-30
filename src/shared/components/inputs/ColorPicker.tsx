import { StyleSheet, View } from 'react-native';
import { Icon, TouchableRipple } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

interface ColorPickerProps {
  value: string;
  colors: readonly string[];
  onChange: (color: string) => void;
}

const SWATCH_SIZE = 40;

export const ColorPicker = ({ value, colors, onChange }: ColorPickerProps) => {
  const theme = useAppTheme();

  return (
    <View style={styles.grid}>
      {colors.map((color) => {
        const selected = color.toLowerCase() === value.toLowerCase();
        return (
          <TouchableRipple
            key={color}
            borderless
            onPress={() => onChange(color)}
            style={[
              styles.swatch,
              { backgroundColor: color },
              selected && { borderColor: theme.colors.onSurface, borderWidth: 3 },
            ]}
            accessibilityRole="radio"
            accessibilityState={{ selected }}
            accessibilityLabel={`Color ${color}`}
          >
            <View>{selected ? <Icon source="check" size={20} color={theme.colors.onPrimary} /> : null}</View>
          </TouchableRipple>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  swatch: {
    width: SWATCH_SIZE,
    height: SWATCH_SIZE,
    borderRadius: SWATCH_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
