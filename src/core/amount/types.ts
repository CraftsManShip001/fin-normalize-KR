export interface AmountInfo {
  isValid: boolean;
  value: number;
  formatted: string;
  currency: string;
  unit?: string;
}