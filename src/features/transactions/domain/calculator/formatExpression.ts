import { formatNumber } from '@/core/utils/money';

import type { Operator } from './calculator.types';
import { tokenize } from './tokenize';

const OPERATOR_SYMBOLS: Record<Operator, string> = { '+': '+', '-': '−', x: '×' };

/** "15000+10%" → "15.000 + 10%" */
export const formatExpression = (expression: string): string =>
  tokenize(expression)
    .map((token) =>
      token.kind === 'number'
        ? `${formatNumber(token.value)}${token.percent ? '%' : ''}`
        : ` ${OPERATOR_SYMBOLS[token.operator]} `,
    )
    .join('');
