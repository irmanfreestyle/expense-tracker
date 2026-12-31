import { Button, Column, Row, Text, TextButton } from '@expo/ui/jetpack-compose';
import {
  background,
  cornerRadius,
  fillMaxSize,
  fillMaxWidth,
  openURL,
  paddingAll,
} from '@expo/ui/jetpack-compose/modifiers';
import { createWidget, type WidgetEnvironment } from 'expo-widgets';

export interface WidgetMonth {
  label: string;
  income: string;
  expense: string;
}

export interface ExpenseSummaryWidgetProps {
  /** Oldest first; the app fills it with pre-formatted totals. */
  months: WidgetMonth[];
  /** Month currently shown; the arrows move it without opening the app. */
  index: number;
}

/**
 * Runs in the widget's isolated runtime: no hooks, no imports at runtime, and nothing from
 * module scope, so every constant lives inside the function.
 */
const ExpenseSummaryWidget = (props: ExpenseSummaryWidgetProps, environment: WidgetEnvironment) => {
  'widget';
  const dark = environment.colorScheme === 'dark';
  const colors = dark
    ? {
        bg: '#1E2125',
        text: '#F1F3F5',
        muted: '#A0A7B1',
        income: '#66BB6A',
        expense: '#EF5350',
      }
    : {
        bg: '#FFFFFF',
        text: '#111111',
        muted: '#6B7280',
        income: '#2E7D32',
        expense: '#E53935',
      };
  const primary = '#1E90FF';
  const addUrl = 'expensetracker://transactions/new';

  const last = props.months.length - 1;
  const index = Math.min(Math.max(props.index, 0), Math.max(last, 0));
  const month = props.months[index];

  return (
    <Column
      verticalArrangement="spaceBetween"
      modifiers={[fillMaxSize(), background(colors.bg), cornerRadius(20), paddingAll(12)]}
    >
      <Row horizontalArrangement="spaceBetween" verticalAlignment="center" modifiers={[fillMaxWidth()]}>
        <TextButton enabled={index > 0} onClick={() => ({ index: index - 1 })}>
          <Text color={primary}>‹</Text>
        </TextButton>
        <Text color={colors.text} style={{ fontWeight: 'bold', fontSize: 15 }}>
          {month ? month.label : 'Open the app to load'}
        </Text>
        <TextButton enabled={index < last} onClick={() => ({ index: index + 1 })}>
          <Text color={primary}>›</Text>
        </TextButton>
      </Row>

      <Row horizontalArrangement="spaceBetween" modifiers={[fillMaxWidth()]}>
        <Column>
          <Text color={colors.muted} style={{ fontSize: 12 }}>
            Income
          </Text>
          <Text color={colors.income} style={{ fontWeight: 'bold', fontSize: 16 }}>
            {month ? month.income : '-'}
          </Text>
        </Column>
        <Column horizontalAlignment="end">
          <Text color={colors.muted} style={{ fontSize: 12 }}>
            Expense
          </Text>
          <Text color={colors.expense} style={{ fontWeight: 'bold', fontSize: 16 }}>
            {month ? month.expense : '-'}
          </Text>
        </Column>
      </Row>

      <Button
        colors={{ containerColor: primary, contentColor: '#FFFFFF' }}
        modifiers={[fillMaxWidth(), openURL(addUrl)]}
      >
        <Text color="#FFFFFF">+ Add transaction</Text>
      </Button>
    </Column>
  );
};

export default createWidget<ExpenseSummaryWidgetProps>('ExpenseSummary', ExpenseSummaryWidget, {
  months: [],
  index: 0,
});
