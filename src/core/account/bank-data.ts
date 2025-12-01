import { BankInfo } from './types';

// 한국 은행 정보 데이터
export const BANK_DATA: BankInfo[] = [
  {
    code: 'kb',
    name: 'KB국민은행',
    accountLengths: [11, 12, 13, 14],
    prefix: ['123', '456', '789']
  },
  {
    code: 'shinhan',
    name: '신한은행',
    accountLengths: [11, 12, 13],
    prefix: ['100', '110', '140']
  },
  {
    code: 'woori',
    name: '우리은행',
    accountLengths: [11, 12, 13],
    prefix: ['101', '102', '103']
  },
  {
    code: 'hana',
    name: '하나은행',
    accountLengths: [11, 12, 13, 14],
    prefix: ['128', '129', '130']
  },
  {
    code: 'nh',
    name: '농협은행',
    accountLengths: [11, 12, 13],
    prefix: ['111', '112', '113']
  },
  {
    code: 'ibk',
    name: '기업은행',
    accountLengths: [11, 12, 13],
    prefix: ['104', '105', '106']
  },
  {
    code: 'kdb',
    name: '한국산업은행',
    accountLengths: [11, 12, 13],
    prefix: ['002', '003', '004']
  },
  {
    code: 'kakao',
    name: '카카오뱅크',
    accountLengths: [13],
    prefix: ['3333']
  },
  {
    code: 'kbank',
    name: '케이뱅크',
    accountLengths: [12, 13],
    prefix: ['1001', '1002']
  },
  {
    code: 'toss',
    name: '토스뱅크',
    accountLengths: [12, 13, 14],
    prefix: ['92']
  }
];

// 계좌번호 패턴으로 은행 추정
export function detectBank(accountNumber: string): BankInfo {
  const digits = accountNumber.replace(/\D/g, '');

  // prefix 기반 매칭
  for (const bank of BANK_DATA) {
    if (bank.prefix) {
      for (const prefix of bank.prefix) {
        if (digits.startsWith(prefix) && bank.accountLengths.includes(digits.length)) {
          return bank;
        }
      }
    }
  }

  // 길이 기반 추정 (부정확할 수 있음)
  const possibleBanks = BANK_DATA.filter(bank =>
    bank.accountLengths.includes(digits.length)
  );

  if (possibleBanks.length > 0) {
    const firstBank = possibleBanks[0];
    if (firstBank) {
      return firstBank;
    }
  }

  return {
    code: 'unknown',
    name: '알 수 없는 은행',
    accountLengths: []
  };
}