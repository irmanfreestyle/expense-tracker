import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button } from 'react-native-paper';
import { DatePickerModal, TimePickerModal } from 'react-native-paper-dates';

import { formatDate, formatTime, withDay, withTime } from '@/core/utils/date';

interface DateTimeButtonsProps {
  value: Date;
  onChange: (value: Date) => void;
}

const LOCALE = 'en';

/** Two tonal buttons (date · time) that open Paper date and time pickers. */
export const DateTimeButtons = ({ value, onChange }: DateTimeButtonsProps) => {
  const [picker, setPicker] = useState<'date' | 'time' | null>(null);
  const close = () => setPicker(null);

  return (
    <View style={styles.row}>
      <Button
        mode="contained-tonal"
        icon="calendar-month-outline"
        onPress={() => setPicker('date')}
        style={styles.dateButton}
        accessibilityLabel="Change date"
      >
        {formatDate(value)}
      </Button>
      <Button
        mode="contained-tonal"
        icon="clock-outline"
        onPress={() => setPicker('time')}
        accessibilityLabel="Change time"
      >
        {formatTime(value)}
      </Button>

      <DatePickerModal
        locale={LOCALE}
        mode="single"
        visible={picker === 'date'}
        date={value}
        onDismiss={close}
        onConfirm={({ date }) => {
          close();
          if (date) onChange(withDay(value, date));
        }}
      />
      <TimePickerModal
        locale={LOCALE}
        visible={picker === 'time'}
        hours={value.getHours()}
        minutes={value.getMinutes()}
        use24HourClock
        onDismiss={close}
        onConfirm={({ hours, minutes }) => {
          close();
          onChange(withTime(value, hours, minutes));
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8 },
  dateButton: { flex: 1 },
});
