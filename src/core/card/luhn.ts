// Luhn 알고리즘을 사용한 카드 번호 유효성 검증
export function validateLuhn(cardNumber: string): boolean {
  if (!cardNumber || !/^\d+$/.test(cardNumber)) {
    return false;
  }

  const digits = cardNumber.split('').map(Number);
  let sum = 0;
  let isEven = false;

  // 뒤에서부터 처리
  for (let i = digits.length - 1; i >= 0; i--) {
    const digitValue = digits[i];
    if (digitValue === undefined) continue;

    let digit = digitValue;

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}