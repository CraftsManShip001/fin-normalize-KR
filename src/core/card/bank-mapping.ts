import { CardIssuerBankMapping } from './types';

// 카드사와 은행 매핑 데이터
export const CARD_ISSUER_BANK_MAPPING: CardIssuerBankMapping[] = [
  { issuer: 'kb', bankCode: 'kb', bankName: 'KB국민은행' },
  { issuer: 'shinhan', bankCode: 'shinhan', bankName: '신한은행' },
  { issuer: 'woori', bankCode: 'woori', bankName: '우리은행' },
  { issuer: 'hana', bankCode: 'hana', bankName: '하나은행' },
  { issuer: 'nh', bankCode: 'nh', bankName: '농협은행' },
  { issuer: 'ibk', bankCode: 'ibk', bankName: '기업은행' },
  { issuer: 'kakao', bankCode: 'kakao', bankName: '카카오뱅크' },
  { issuer: 'toss', bankCode: 'toss', bankName: '토스뱅크' },
  // 카드 전문사 (은행계열이 아닌 카드사들)
  { issuer: 'samsung', bankCode: 'unknown', bankName: '삼성카드' },
  { issuer: 'hyundai', bankCode: 'unknown', bankName: '현대카드' },
  { issuer: 'lotte', bankCode: 'unknown', bankName: '롯데카드' },
  { issuer: 'city', bankCode: 'unknown', bankName: '씨티카드' },
  { issuer: 'bc', bankCode: 'unknown', bankName: 'BC카드' },
];

// 카드사로 은행 코드 조회
export function getCardIssuerBankCode(issuer: string): string | null {
  const mapping = CARD_ISSUER_BANK_MAPPING.find(m => m.issuer === issuer);
  return mapping?.bankCode === 'unknown' ? null : mapping?.bankCode || null;
}

// 카드사로 은행 이름 조회
export function getCardIssuerBankName(issuer: string): string | null {
  const mapping = CARD_ISSUER_BANK_MAPPING.find(m => m.issuer === issuer);
  return mapping?.bankCode === 'unknown' ? null : mapping?.bankName || null;
}