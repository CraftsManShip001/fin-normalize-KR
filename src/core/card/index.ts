import { validateLuhn } from './luhn';
import { getBinInfo, detectBankFromCard } from './bin-data';
import { extractDigits, formatCardNumber, maskCardNumber } from './formatter';
import { CardInfo } from './types';

// 카드 번호 종합 분석 및 정규화
export function normalizeCard(input: string): CardInfo {
  const digits = extractDigits(input);
  const binInfo = getBinInfo(digits);
  const bankInfo = detectBankFromCard(digits);
  const isValid = validateLuhn(digits) && binInfo.length.includes(digits.length);

  return {
    isValid,
    scheme: binInfo.scheme,
    issuer: binInfo.issuer,
    formatted: formatCardNumber(digits),
    masked: maskCardNumber(digits),
    digits,
    bankCode: bankInfo.bankCode,
    bankName: bankInfo.bankName,
  };
}

export * from './types';
export * from './luhn';
export * from './bin-data';
export * from './formatter';
export * from './bank-mapping';