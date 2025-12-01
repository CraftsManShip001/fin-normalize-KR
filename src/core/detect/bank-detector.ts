import { detectBank } from '../account/bank-data';
import { detectBankFromCard } from '../card/bin-data';
import { BankInfo } from '../account/types';

// 통합 은행 감지 결과
export interface UnifiedBankDetectionResult {
  bankCode: string | null;
  bankName: string | null;
  confidence: 'high' | 'medium' | 'low';
  source: 'account_prefix' | 'account_length' | 'card_bin' | 'unknown';
  additionalInfo?: {
    accountLength?: number;
    cardIssuer?: string;
    cardScheme?: string;
  };
}

/**
 * 계좌번호 또는 카드번호에서 은행 정보를 통합적으로 추론
 * @param input - 계좌번호 또는 카드번호 (문자열)
 * @returns 은행 감지 결과
 */
export function detectBankUnified(input: string): UnifiedBankDetectionResult {
  const digits = input.replace(/\D/g, '');

  // 입력 길이에 따른 타입 추정
  const isLikelyCard = digits.length >= 13 && digits.length <= 19;
  const isLikelyAccount = digits.length >= 10 && digits.length <= 15;

  // 카드번호로 추정되는 경우
  if (isLikelyCard) {
    const cardBankInfo = detectBankFromCard(digits);

    if (cardBankInfo.bankCode) {
      return {
        bankCode: cardBankInfo.bankCode,
        bankName: cardBankInfo.bankName,
        confidence: 'high',
        source: 'card_bin',
        additionalInfo: {
          cardIssuer: cardBankInfo.issuer,
          cardScheme: cardBankInfo.scheme
        }
      };
    }

    // 카드 전문사인 경우
    if (cardBankInfo.issuer !== 'unknown') {
      return {
        bankCode: null,
        bankName: null,
        confidence: 'high',
        source: 'card_bin',
        additionalInfo: {
          cardIssuer: cardBankInfo.issuer,
          cardScheme: cardBankInfo.scheme
        }
      };
    }
  }

  // 계좌번호로 추정되는 경우 또는 카드에서 매칭되지 않은 경우
  if (isLikelyAccount || !isLikelyCard) {
    const accountBankInfo = detectBank(digits);

    if (accountBankInfo.code !== 'unknown') {
      // prefix 기반 매칭인지 확인
      const hasPrefix = accountBankInfo.prefix && accountBankInfo.prefix.length > 0;
      const prefixMatched = hasPrefix && accountBankInfo.prefix!.some(prefix => digits.startsWith(prefix));

      return {
        bankCode: accountBankInfo.code,
        bankName: accountBankInfo.name,
        confidence: prefixMatched ? 'high' : 'medium',
        source: prefixMatched ? 'account_prefix' : 'account_length',
        additionalInfo: {
          accountLength: digits.length
        }
      };
    }
  }

  return {
    bankCode: null,
    bankName: null,
    confidence: 'low',
    source: 'unknown'
  };
}

/**
 * 레거시 호환용 - 계좌번호 기반 은행 감지 (기존 detectBank와 동일)
 * @deprecated 새로운 코드에서는 detectBankUnified를 사용하세요
 */
export function detectBankFromAccount(accountNumber: string): BankInfo {
  return detectBank(accountNumber);
}