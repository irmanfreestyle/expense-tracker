import { StyleSheet, View } from 'react-native';
import { IconButton, Text, TouchableRipple } from 'react-native-paper';

import type { YearMonth } from '@/core/types/common';
import { currentYearMonth, formatMonthLabel, shiftMonth } from '@/core/utils/date';

interface MonthSelectorProps {
  value: YearMonth;
  onChange: (month: YearMonth) => void;
}

/** ‹ December 2026 › — tap the title to jump back to the current month. */
export const MonthSelector = ({ value, onChange }: MonthSelectorProps) => {
  const isCurrent = value === currentYearMonth();

  return (
    <View style={styles.row}>
      <IconButton icon="chevron-left" onPress={() => onChange(shiftMonth(value, -1))} accessibilityLabel="Previous month" />
      <TouchableRipple
        borderless
        disabled={isCurrent}
        onPress={() => onChange(currentYearMonth())}
        style={styles.title}
        accessibilityLabel="Go to current month"
      >
        <Text variant="titleMedium">{formatMonthLabel(value)}</Text>
      </TouchableRipple>
      <IconButton icon="chevron-right" onPress={() => onChange(shiftMonth(value, 1))} accessibilityLabel="Next month" />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  title: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, minWidth: 160, alignItems: 'center' },
});
