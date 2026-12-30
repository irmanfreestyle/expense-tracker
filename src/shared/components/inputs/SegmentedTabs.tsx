import { StyleSheet, View } from 'react-native';
import { Text, TouchableRipple } from 'react-native-paper';

import { useAppTheme } from '@/core/theme/useAppTheme';

export interface SegmentedTabOption<TValue extends string> {
  value: TValue;
  label: string;
}

interface SegmentedTabsProps<TValue extends string> {
  value: TValue;
  options: readonly SegmentedTabOption<TValue>[];
  onChange: (value: TValue) => void;
}

/** Borderless pill tabs: secondary-blue track, dodgerblue active tab. */
export const SegmentedTabs = <TValue extends string>({ value, options, onChange }: SegmentedTabsProps<TValue>) => {
  const theme = useAppTheme();

  return (
    <View style={[styles.track, { backgroundColor: theme.colors.primaryContainer }]} accessibilityRole="tablist">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <TouchableRipple
            key={option.value}
            borderless
            onPress={() => onChange(option.value)}
            style={[styles.tab, active && { backgroundColor: theme.colors.primary }]}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
          >
            <Text
              variant="labelLarge"
              style={{ color: active ? theme.colors.onPrimary : theme.colors.onPrimaryContainer }}
            >
              {option.label}
            </Text>
          </TouchableRipple>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  track: { flexDirection: 'row', borderRadius: 999, padding: 4 },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 10, borderRadius: 999 },
});
