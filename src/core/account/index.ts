// import { detectBank } from './bank-data'; // 새로운 detector로 교체됨
import { extractDigits, formatAccountNumber, maskAccountNumber, validateAccountLength } from './formatter';
import { getBestBankMatch, detectAccountNumber } from './detector';
import { AccountInfo } from './types';

/**
 * 계좌번호 종합 분석 및 정규화 (토스 방식 스코어링 시스템 적용)
 */
export function normalizeAccount(input: string): AccountInfo {
  const digits = extractDigits(input);

  // 새로운 스코어링 시스템으로 은행 감지
  const bestMatch = getBestBankMatch(digits);

  // 기본 유효성 검사
  const isValid = validateAccountLength(digits) && bestMatch !== null && bestMatch.confidence > 0.3;

  // 은행 정보 (새로운 시스템 우선, 실패 시 기존 시스템 fallback)
  const bankInfo = bestMatch || {
    bank: 'unknown',
    bankName: '알 수 없는 은행',
    bankCode: '000',
    confidence: 0
  };

  return {
    isValid,
    bank: bankInfo.bank,
    bankName: bankInfo.bankName,
    formatted: formatAccountNumber(digits),
    masked: maskAccountNumber(digits),
    digits,
    confidence: bestMatch?.confidence || 0, // 신뢰도 추가
    possibleBanks: bestMatch ? detectAccountNumber({ accountNumber: digits, length: 3 }) : [] // 가능한 은행들
  };
}

export * from './types';
export * from './bank-data';
export * from './formatter';
export * from './detector';
export * from './bank-patterns';