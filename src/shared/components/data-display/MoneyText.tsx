import type { ComponentProps } from 'react';
import { Text } from 'react-native-paper';

import { getToneColor, type Tone } from '@/core/theme/tone';
import { useAppTheme } from '@/core/theme/useAppTheme';
import { formatRupiah } from '@/core/utils/money';

type TextProps = ComponentProps<typeof Text>;

interface MoneyTextProps extends Omit<TextProps, 'children'> {
  amount: number;
  tone?: Tone;
  /** Show "+ " for income and "- " for expense. */
  signed?: boolean;
}

export const MoneyText = ({ amount, tone = 'neutral', signed = false, style, ...textProps }: MoneyTextProps) => {
  const theme = useAppTheme();
  const text = formatRupiah(amount, {
    sign: signed && tone !== 'neutral' ? 'always' : 'negative',
    negative: signed && tone === 'expense',
  });

  return (
    <Text {...textProps} style={[{ color: getToneColor(theme, tone) }, style]}>
      {text}
    </Text>
  );
};
