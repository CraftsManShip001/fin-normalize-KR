import { parseAmount, detectCurrency, formatAmount } from './parser';
import { AmountInfo } from './types';

// 금액 종합 분석 및 정규화
export function normalizeAmount(input: string): AmountInfo {
  const value = parseAmount(input);
  const currency = detectCurrency(input);
  const isValid = value > 0;

  return {
    isValid,
    value,
    formatted: formatAmount(value, currency),
    currency,
  };
}

export * from './types';
export * from './parser';