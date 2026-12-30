import type { CalculatorToken, Operator } from './calculator.types';
import { tokenize } from './tokenize';

/**
 * Evaluates a calculator expression with `×` precedence over `+`/`−`.
 *
 * Percent rules (phone-calculator semantics):
 *  - `a + b%` → a + a·b/100   (percentage of the running total)
 *  - `a − b%` → a − a·b/100
 *  - `a × b%` → a·b/100
 *  - leading `b%` → b/100
 *
 * A trailing operator is ignored. The result is rounded to whole Rupiah.
 */
export const evaluateTokens = (tokens: CalculatorToken[]): number => {
  let total = 0;
  let term = 0;
  let previousOperator: Operator | null = null;

  for (const token of tokens) {
    if (token.kind === 'operator') {
      if (token.operator !== 'x') {
        total += term;
        term = 0;
      }
      previousOperator = token.operator;
      continue;
    }

    const { value, percent } = token;
    switch (previousOperator) {
      case null:
        term = percent ? value / 100 : value;
        break;
      case 'x':
        term *= percent ? value / 100 : value;
        break;
      case '+':
        term = percent ? (total * value) / 100 : value;
        break;
      case '-':
        term = -(percent ? (total * value) / 100 : value);
        break;
    }
  }

  return Math.round(total + term);
};

export const evaluate = (expression: string): number => evaluateTokens(tokenize(expression));

/** True when the expression contains anything beyond a plain number. */
export const hasPendingOperation = (expression: string): boolean => /[+\-x%]/.test(expression);
