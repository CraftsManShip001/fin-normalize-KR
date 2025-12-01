/**
 * 계좌번호 포맷팅 유틸리티
 */

/**
 * 계좌번호에서 숫자만 추출
 */
export function extractDigits(input: string): string {
  return input.replace(/\D/g, '');
}

/**
 * 계좌번호 포맷팅 (XXX-XXXXXX-XXXXX)
 */
export function formatAccountNumber(accountNumber: string): string {
  const digits = extractDigits(accountNumber);

  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 9) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  } else if (digits.length === 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  } else if (digits.length === 11) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
  } else if (digits.length === 12) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 9)}-${digits.slice(9)}`;
  } else if (digits.length === 13) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 9)}-${digits.slice(9)}`;
  } else if (digits.length === 14) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 9)}-${digits.slice(9)}`;
  } else {
    return `${digits.slice(0, 3)}-${digits.slice(3, -5)}-${digits.slice(-5)}`;
  }
}

/**
 * 계좌번호 마스킹 (앞3자리-******-뒤3자리)
 */
export function maskAccountNumber(accountNumber: string): string {
  const digits = extractDigits(accountNumber);

  if (digits.length < 6) {
    return digits.replace(/./g, '*');
  }

  if (digits.length >= 10 && digits.length <= 14) {
    const first3 = digits.slice(0, 3);
    const last3 = digits.slice(-3);

    // 14자리: 123-*********-234
    if (digits.length === 14) {
      return `${first3}-*********-${last3}`;
    }
    // 13자리: 123-********-234
    if (digits.length === 13) {
      return `${first3}-********-${last3}`;
    }
    // 12자리: 123-******-234
    if (digits.length === 12) {
      return `${first3}-******-${last3}`;
    }
    // 11자리: 123-*****-234
    if (digits.length === 11) {
      return `${first3}-*****-${last3}`;
    }
    // 10자리: 123-****-234
    if (digits.length === 10) {
      return `${first3}-****-${last3}`;
    }
  }

  const first3 = digits.slice(0, 3);
  const last3 = digits.slice(-3);
  const middleLength = digits.length - 6;
  const middle = '*'.repeat(middleLength);

  return formatAccountNumber(first3 + middle + last3);
}

/**
 * 기본 계좌번호 유효성 검증 (길이 기반)
 */
export function validateAccountLength(accountNumber: string): boolean {
  const digits = extractDigits(accountNumber);
  return digits.length >= 10 && digits.length <= 14;
}