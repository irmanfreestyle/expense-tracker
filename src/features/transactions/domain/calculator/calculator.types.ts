export type Operator = '+' | '-' | 'x';

export type DigitKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

export type CalculatorKey = DigitKey | '000' | Operator | '%' | 'backspace' | 'clear';

export type CalculatorToken =
  | { kind: 'number'; value: number; percent: boolean }
  | { kind: 'operator'; operator: Operator };
