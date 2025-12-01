import { BinInfo } from './types';

// 한국 카드사 BIN 데이터 (실제 발급 BIN 기반)
// 주요 카드사의 실제 BIN 범위와 정보
export const BIN_DATA: BinInfo[] = [
  // KB국민카드 (대한민국 1위 카드사)
  { bin: '9403', issuer: 'kb', scheme: 'bc', length: [16], bankCode: 'kb' },
  { bin: '9404', issuer: 'kb', scheme: 'bc', length: [16], bankCode: 'kb' },
  { bin: '9405', issuer: 'kb', scheme: 'bc', length: [16], bankCode: 'kb' },
  { bin: '4300', issuer: 'kb', scheme: 'visa', length: [16], bankCode: 'kb' },
  { bin: '4301', issuer: 'kb', scheme: 'visa', length: [16], bankCode: 'kb' },
  { bin: '4302', issuer: 'kb', scheme: 'visa', length: [16], bankCode: 'kb' },
  { bin: '5267', issuer: 'kb', scheme: 'mastercard', length: [16], bankCode: 'kb' },
  { bin: '5268', issuer: 'kb', scheme: 'mastercard', length: [16], bankCode: 'kb' },

  // 신한카드 (대한민국 2위 카드사)
  { bin: '4887', issuer: 'shinhan', scheme: 'visa', length: [16], bankCode: 'shinhan' },
  { bin: '4658', issuer: 'shinhan', scheme: 'visa', length: [16], bankCode: 'shinhan' },
  { bin: '4659', issuer: 'shinhan', scheme: 'visa', length: [16], bankCode: 'shinhan' },
  { bin: '4625', issuer: 'shinhan', scheme: 'visa', length: [16], bankCode: 'shinhan' },
  { bin: '5409', issuer: 'shinhan', scheme: 'mastercard', length: [16], bankCode: 'shinhan' },
  { bin: '5410', issuer: 'shinhan', scheme: 'mastercard', length: [16], bankCode: 'shinhan' },
  { bin: '5540', issuer: 'shinhan', scheme: 'mastercard', length: [16], bankCode: 'shinhan' },
  { bin: '9418', issuer: 'shinhan', scheme: 'bc', length: [16], bankCode: 'shinhan' },
  { bin: '9419', issuer: 'shinhan', scheme: 'bc', length: [16], bankCode: 'shinhan' },

  // 삼성카드 (삼성그룹 - 카드전문사)
  { bin: '4131', issuer: 'samsung', scheme: 'visa', length: [16] },
  { bin: '4132', issuer: 'samsung', scheme: 'visa', length: [16] },
  { bin: '4380', issuer: 'samsung', scheme: 'visa', length: [16] },
  { bin: '4381', issuer: 'samsung', scheme: 'visa', length: [16] },
  { bin: '5348', issuer: 'samsung', scheme: 'mastercard', length: [16] },
  { bin: '5349', issuer: 'samsung', scheme: 'mastercard', length: [16] },
  { bin: '5455', issuer: 'samsung', scheme: 'mastercard', length: [16] },
  { bin: '9401', issuer: 'samsung', scheme: 'bc', length: [16] },
  { bin: '9402', issuer: 'samsung', scheme: 'bc', length: [16] },
  // 삼성카드 AMEX (15자리)
  { bin: '3791', issuer: 'samsung', scheme: 'amex', length: [15] },
  { bin: '3799', issuer: 'samsung', scheme: 'amex', length: [15] },

  // 현대카드 (현대차그룹 - 카드전문사)
  { bin: '4502', issuer: 'hyundai', scheme: 'visa', length: [16] },
  { bin: '4503', issuer: 'hyundai', scheme: 'visa', length: [16] },
  { bin: '4504', issuer: 'hyundai', scheme: 'visa', length: [16] },
  { bin: '5428', issuer: 'hyundai', scheme: 'mastercard', length: [16] },
  { bin: '5429', issuer: 'hyundai', scheme: 'mastercard', length: [16] },
  { bin: '5580', issuer: 'hyundai', scheme: 'mastercard', length: [16] },
  { bin: '9428', issuer: 'hyundai', scheme: 'bc', length: [16] },
  { bin: '9429', issuer: 'hyundai', scheme: 'bc', length: [16] },

  // 롯데카드 (롯데그룹 - 카드전문사)
  { bin: '4571', issuer: 'lotte', scheme: 'visa', length: [16] },
  { bin: '4572', issuer: 'lotte', scheme: 'visa', length: [16] },
  { bin: '4573', issuer: 'lotte', scheme: 'visa', length: [16] },
  { bin: '5470', issuer: 'lotte', scheme: 'mastercard', length: [16] },
  { bin: '5471', issuer: 'lotte', scheme: 'mastercard', length: [16] },
  { bin: '5590', issuer: 'lotte', scheme: 'mastercard', length: [16] },
  { bin: '9470', issuer: 'lotte', scheme: 'bc', length: [16] },
  { bin: '9471', issuer: 'lotte', scheme: 'bc', length: [16] },

  // 농협카드 (NH농협은행)
  { bin: '4514', issuer: 'nh', scheme: 'visa', length: [16], bankCode: 'nh' },
  { bin: '4515', issuer: 'nh', scheme: 'visa', length: [16], bankCode: 'nh' },
  { bin: '4516', issuer: 'nh', scheme: 'visa', length: [16], bankCode: 'nh' },
  { bin: '5363', issuer: 'nh', scheme: 'mastercard', length: [16], bankCode: 'nh' },
  { bin: '5364', issuer: 'nh', scheme: 'mastercard', length: [16], bankCode: 'nh' },
  { bin: '5520', issuer: 'nh', scheme: 'mastercard', length: [16], bankCode: 'nh' },
  { bin: '9430', issuer: 'nh', scheme: 'bc', length: [16], bankCode: 'nh' },
  { bin: '9431', issuer: 'nh', scheme: 'bc', length: [16], bankCode: 'nh' },

  // 우리카드 (우리금융그룹)
  { bin: '4364', issuer: 'woori', scheme: 'visa', length: [16], bankCode: 'woori' },
  { bin: '4365', issuer: 'woori', scheme: 'visa', length: [16], bankCode: 'woori' },
  { bin: '4366', issuer: 'woori', scheme: 'visa', length: [16], bankCode: 'woori' },
  { bin: '5595', issuer: 'woori', scheme: 'mastercard', length: [16], bankCode: 'woori' },
  { bin: '5596', issuer: 'woori', scheme: 'mastercard', length: [16], bankCode: 'woori' },
  { bin: '5560', issuer: 'woori', scheme: 'mastercard', length: [16], bankCode: 'woori' },
  { bin: '9449', issuer: 'woori', scheme: 'bc', length: [16], bankCode: 'woori' },
  { bin: '9450', issuer: 'woori', scheme: 'bc', length: [16], bankCode: 'woori' },

  // 하나카드 (하나금융그룹)
  { bin: '4567', issuer: 'hana', scheme: 'visa', length: [16], bankCode: 'hana' },
  { bin: '4568', issuer: 'hana', scheme: 'visa', length: [16], bankCode: 'hana' },
  { bin: '4579', issuer: 'hana', scheme: 'visa', length: [16], bankCode: 'hana' },
  { bin: '5406', issuer: 'hana', scheme: 'mastercard', length: [16], bankCode: 'hana' },
  { bin: '5407', issuer: 'hana', scheme: 'mastercard', length: [16], bankCode: 'hana' },
  { bin: '5550', issuer: 'hana', scheme: 'mastercard', length: [16], bankCode: 'hana' },
  { bin: '9412', issuer: 'hana', scheme: 'bc', length: [16], bankCode: 'hana' },
  { bin: '9413', issuer: 'hana', scheme: 'bc', length: [16], bankCode: 'hana' },

  // IBK기업은행카드
  { bin: '4506', issuer: 'ibk', scheme: 'visa', length: [16], bankCode: 'ibk' },
  { bin: '4507', issuer: 'ibk', scheme: 'visa', length: [16], bankCode: 'ibk' },
  { bin: '5530', issuer: 'ibk', scheme: 'mastercard', length: [16], bankCode: 'ibk' },
  { bin: '5531', issuer: 'ibk', scheme: 'mastercard', length: [16], bankCode: 'ibk' },
  { bin: '9506', issuer: 'ibk', scheme: 'bc', length: [16], bankCode: 'ibk' },

  // 씨티카드 (한국씨티은행 - 외국계 은행)
  { bin: '4353', issuer: 'city', scheme: 'visa', length: [16] },
  { bin: '4354', issuer: 'city', scheme: 'visa', length: [16] },
  { bin: '5389', issuer: 'city', scheme: 'mastercard', length: [16] },
  { bin: '5390', issuer: 'city', scheme: 'mastercard', length: [16] },
  // 씨티카드 AMEX (15자리)
  { bin: '3741', issuer: 'city', scheme: 'amex', length: [15] },
  { bin: '3742', issuer: 'city', scheme: 'amex', length: [15] },

  // BC카드 (BC카드 직접발행 - 카드전문사)
  { bin: '9490', issuer: 'bc', scheme: 'bc', length: [16] },
  { bin: '9491', issuer: 'bc', scheme: 'bc', length: [16] },
  { bin: '9492', issuer: 'bc', scheme: 'bc', length: [16] },

  // 카카오뱅크카드
  { bin: '4772', issuer: 'kakao', scheme: 'visa', length: [16], bankCode: 'kakao' },

  // 토스카드 (추후 실제 BIN으로 업데이트 필요)
  // { bin: 'XXXX', issuer: 'toss', scheme: 'visa', length: [16] },
];

// BIN을 기반으로 카드 정보 조회
export function getBinInfo(cardNumber: string): BinInfo {
  const bin4 = cardNumber.substring(0, 4);
  const bin6 = cardNumber.substring(0, 6);

  // 6자리 BIN 먼저 확인
  let binInfo = BIN_DATA.find(data => bin6.startsWith(data.bin));

  // 4자리 BIN 확인
  if (!binInfo) {
    binInfo = BIN_DATA.find(data => bin4.startsWith(data.bin));
  }

  if (binInfo) {
    return binInfo;
  }

  // 기본 국제 카드 스킴 판별
  if (bin4.startsWith('4')) {
    return { bin: bin4, issuer: 'unknown', scheme: 'visa', length: [16] };
  } else if (bin4.startsWith('5')) {
    return { bin: bin4, issuer: 'unknown', scheme: 'mastercard', length: [16] };
  } else if (bin4.startsWith('3')) {
    return { bin: bin4, issuer: 'unknown', scheme: 'amex', length: [15] };
  } else if (bin4.startsWith('35')) {
    return { bin: bin4, issuer: 'unknown', scheme: 'jcb', length: [16] };
  }

  return { bin: bin4, issuer: 'unknown', scheme: 'unknown', length: [16] };
}

// 카드 번호로 은행 정보 추론
export function detectBankFromCard(cardNumber: string): {
  bankCode: string | null;
  bankName: string | null;
  issuer: string;
  scheme: string;
} {
  const binInfo = getBinInfo(cardNumber);

  // 은행 계열 카드사인 경우 은행 정보 반환
  if (binInfo.bankCode) {
    const bankNames: Record<string, string> = {
      'kb': 'KB국민은행',
      'shinhan': '신한은행',
      'woori': '우리은행',
      'hana': '하나은행',
      'nh': '농협은행',
      'ibk': '기업은행',
      'kakao': '카카오뱅크',
      'toss': '토스뱅크'
    };

    return {
      bankCode: binInfo.bankCode,
      bankName: bankNames[binInfo.bankCode] || binInfo.bankCode,
      issuer: binInfo.issuer,
      scheme: binInfo.scheme
    };
  }

  // 카드 전문사인 경우 null 반환
  return {
    bankCode: null,
    bankName: null,
    issuer: binInfo.issuer,
    scheme: binInfo.scheme
  };
}