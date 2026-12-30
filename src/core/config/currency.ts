export const CURRENCY = {
  code: 'IDR',
  symbol: 'Rp',
  thousandSeparator: '.',
} as const;

/** Upper bound for a single transaction amount, in Rupiah. */
export const MAX_AMOUNT = 999_999_999_999;
