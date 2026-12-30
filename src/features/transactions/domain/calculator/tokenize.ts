import type { CalculatorToken, Operator } from './calculator.types';

const TOKEN_PATTERN = /(\d+)(%?)|([+\-x])/g;

/** "15000+10%" → [15000, +, 10%]. The expression is produced by `applyKey`, so it is always well-formed. */
export const tokenize = (expression: string): CalculatorToken[] =>
  Array.from(expression.matchAll(TOKEN_PATTERN), ([, digits, percent, operator]) =>
    digits !== undefined
      ? { kind: 'number' as const, value: Number(digits), percent: percent === '%' }
      : { kind: 'operator' as const, operator: operator as Operator },
  );
