export type BankCode =
  | 'kb' // KB국민은행
  | 'shinhan' // 신한은행
  | 'woori' // 우리은행
  | 'hana' // 하나은행
  | 'nh' // 농협은행
  | 'ibk' // 기업은행
  | 'sc' // SC제일은행
  | 'city' // 씨티은행
  | 'kdb' // 산업은행
  | 'nonghyup' // 농협중앙회
  | 'kakao' // 카카오뱅크
  | 'kbank' // 케이뱅크
  | 'toss' // 토스뱅크
  | 'unknown';

export interface BankInfo {
  code: BankCode;
  name: string;
  accountLengths: number[];
  prefix?: string[];
}

export interface AccountInfo {
  isValid: boolean;
  bank: BankCode | string;
  bankName: string;
  formatted: string;
  masked: string;
  digits: string;
  confidence?: number; // 신뢰도 (0-1)
  possibleBanks?: Array<{
    bank: string;
    bankName: string;
    bankCode: string;
    confidence: number;
  }>; // 가능한 은행들 목록
}