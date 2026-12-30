import type { CalculatorKey, Operator } from './calculator.types';

export const MAX_DIGITS_PER_NUMBER = 12;

const OPERATORS: ReadonlySet<string> = new Set<Operator>(['+', '-', 'x']);

const isOperator = (char: string | undefined) => char !== undefined && OPERATORS.has(char);
const isDigit = (char: string | undefined) => char !== undefined && char >= '0' && char <= '9';
const trailingNumber = (expression: string) => /\d*$/.exec(expression)?.[0] ?? '';

const appendDigits = (expression: string, digits: string): string => {
  if (expression.endsWith('%')) return expression;

  const current = trailingNumber(expression);
  const head = expression.slice(0, expression.length - current.length);
  const next = (current + digits).replace(/^0+(?=\d)/, ''); // "0"+"5" → "5", ""+"000" → "0"

  return next.length > MAX_DIGITS_PER_NUMBER ? expression : head + next;
};

const appendOperator = (expression: string, operator: Operator): string => {
  if (expression === '') return expression;
  if (isOperator(expression.at(-1))) return expression.slice(0, -1) + operator;
  return expression + operator;
};

const appendPercent = (expression: string): string =>
  isDigit(expression.at(-1)) ? `${expression}%` : expression;

/** Pure state transition: (expression, key) → next expression. */
export const applyKey = (expression: string, key: CalculatorKey): string => {
  switch (key) {
    case 'clear':
      return '';
    case 'backspace':
      return expression.slice(0, -1);
    case '%':
      return appendPercent(expression);
    case '+':
    case '-':
    case 'x':
      return appendOperator(expression, key);
    default:
      return appendDigits(expression, key);
  }
};
