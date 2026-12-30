/** Unique identifier (UUID v4). */
export type Id = string;

/** Unix epoch in milliseconds. */
export type Timestamp = number;

/** Calendar month in `YYYY-MM` format. */
export type YearMonth = string;

/** Half-open time range: `start <= t < end`. */
export interface DateRange {
  start: Timestamp;
  end: Timestamp;
}

export type AsyncStatus = 'idle' | 'loading' | 'ready' | 'error';
