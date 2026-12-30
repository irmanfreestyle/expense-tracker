/** Library-agnostic chart data: screens never depend on a chart package's types. */
export interface ChartDatum {
  key: string;
  label: string;
  value: number;
  color: string;
}

export interface ChartSeries {
  key: string;
  label: string;
  color: string;
  values: number[];
}

export type ValueFormatter = (value: number) => string;
