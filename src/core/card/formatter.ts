/**
 * 카드 번호 포맷팅 유틸리티
 */

/**
 * 카드 번호에서 숫자만 추출
 */
export function extractDigits(input: string): string {
  return input.replace(/\D/g, '');
}

/**
 * 카드 번호 포맷팅
 * AMEX (15자리): ####-######-#####
 * 기타 (16자리): ####-####-####-####
 */
export function formatCardNumber(cardNumber: string): string {
  const digits = extractDigits(cardNumber);

  // AMEX 15자리 특별 포맷
  if (digits.length === 15) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 10)}-${digits.slice(10)}`;
  }

  // 일반 카드 포맷 (16자리)
  if (digits.length <= 4) {
    return digits;
  } else if (digits.length <= 8) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  } else if (digits.length <= 12) {
    return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8)}`;
  } else {
    return `${digits.slice(0, 4)}-${digits.slice(4, 8)}-${digits.slice(8, 12)}-${digits.slice(12)}`;
  }
}

/**
 * 카드 번호 마스킹
 * AMEX (15자리): ####-******-#####
 * 기타 (16자리): ####-****-****-####
 */
export function maskCardNumber(cardNumber: string): string {
  const digits = extractDigits(cardNumber);

  if (digits.length < 8) {
    return digits.replace(/./g, '*');
  }

  if (digits.length >= 13 && digits.length <= 19) {
    const first4 = digits.slice(0, 4);

    // AMEX 15자리의 경우: 3791-******-60948
    if (digits.length === 15) {
      const last5 = digits.slice(-5);
      return `${first4}-******-${last5}`;
    }

    // 16자리 카드의 경우: 1234-****-****-5678
    if (digits.length === 16) {
      const last4 = digits.slice(-4);
      return `${first4}-****-****-${last4}`;
    }

    // 기타 길이는 동적으로 처리
    const last4 = digits.slice(-4);
    const middleLength = digits.length - 8;
    const middle = '*'.repeat(middleLength);
    return formatCardNumber(first4 + middle + last4);
  }

  return formatCardNumber(digits);
}