import { validateBizNumber } from './validator';
import { extractDigits, formatBizNumber, maskBizNumber } from './formatter';
import { BizNumberInfo } from './types';

// 사업자등록번호 종합 분석 및 정규화
export function normalizeBizNumber(input: string): BizNumberInfo {
  const digits = extractDigits(input);
  const isValid = validateBizNumber(digits);

  return {
    isValid,
    formatted: formatBizNumber(digits),
    masked: maskBizNumber(digits),
    digits,
  };
}

export * from './types';
export * from './validator';
export * from './formatter';