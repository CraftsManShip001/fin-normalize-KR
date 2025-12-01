export type CardScheme = 'visa' | 'mastercard' | 'amex' | 'jcb' | 'unionpay' | 'bc' | 'unknown';

export type CardIssuer =
  | 'kb' // KB국민카드
  | 'shinhan' // 신한카드
  | 'samsung' // 삼성카드
  | 'hyundai' // 현대카드
  | 'lotte' // 롯데카드
  | 'nh' // 농협카드
  | 'woori' // 우리카드
  | 'city' // 시티카드
  | 'hana' // 하나카드
  | 'ibk' // IBK기업은행카드
  | 'bc' // BC카드
  | 'kakao' // 카카오뱅크카드
  | 'toss' // 토스카드
  | 'unknown';

export interface BinInfo {
  bin: string;
  issuer: CardIssuer;
  scheme: CardScheme;
  length: number[];
  bankCode?: string; // 카드사의 은행 코드 (은행계열 카드사인 경우)
}

// 카드사와 은행 매핑 정보
export interface CardIssuerBankMapping {
  issuer: CardIssuer;
  bankCode: string;
  bankName: string;
}

export interface CardInfo {
  isValid: boolean;
  scheme: CardScheme;
  issuer: CardIssuer;
  formatted: string;
  masked: string;
  digits: string;
  bankCode?: string | null; // 연결된 은행 코드 (은행계열 카드사인 경우)
  bankName?: string | null; // 연결된 은행 이름 (은행계열 카드사인 경우)
}