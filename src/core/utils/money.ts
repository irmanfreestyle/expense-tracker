import { CURRENCY } from '@/core/config/currency';

type SignDisplay = 'never' | 'always' | 'negative';

interface FormatRupiahOptions {
  sign?: SignDisplay;
  /** Treat the amount as negative when rendering the sign (amounts are stored unsigned). */
  negative?: boolean;
}

const THOUSANDS_PATTERN = /\B(?=(\d{3})+(?!\d))/g;

/** 1500000 → "1.500.000" */
export const formatNumber = (value: number): string =>
  Math.abs(Math.round(value)).toString().replace(THOUSANDS_PATTERN, CURRENCY.thousandSeparator);

const resolveSign = (isNegative: boolean, sign: SignDisplay): string => {
  if (sign === 'never') return '';
  if (isNegative) return '- ';
  return sign === 'always' ? '+ ' : '';
};

/** 1500000 → "Rp 1.500.000" */
export const formatRupiah = (amount: number, options: FormatRupiahOptions = {}): string => {
  const { sign = 'negative', negative = false } = options;
  const isNegative = negative || amount < 0;
  return `${resolveSign(isNegative, sign)}${CURRENCY.symbol} ${formatNumber(amount)}`;
};

const COMPACT_UNITS = [
  { value: 1_000_000_000_000, suffix: 'T' },
  { value: 1_000_000_000, suffix: 'M' },
  { value: 1_000_000, suffix: 'jt' },
  { value: 1_000, suffix: 'rb' },
] as const;

/** 1500000 → "1,5 jt", 250000 → "250 rb" — for chart axes. */
export const formatRupiahCompact = (amount: number): string => {
  const absolute = Math.abs(amount);
  const unit = COMPACT_UNITS.find((candidate) => absolute >= candidate.value);
  if (!unit) return formatNumber(amount);
  const scaled = Math.round((absolute / unit.value) * 10) / 10;
  return `${scaled.toString().replace('.', ',')} ${unit.suffix}`;
};
