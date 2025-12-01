// 사업자등록번호 포맷팅 유틸리티

// 사업자등록번호에서 숫자만 추출
export function extractDigits(input: string): string {
  return input.replace(/\D/g, '');
}

// 사업자등록번호 포맷팅
export function formatBizNumber(bizNumber: string): string {
  const digits = extractDigits(bizNumber);

  if (digits.length <= 3) {
    return digits;
  } else if (digits.length <= 5) {
    return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  } else if (digits.length <= 10) {
    return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
  } else {
    return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5, 10)}`;
  }
}

// 사업자등록번호 마스킹
export function maskBizNumber(bizNumber: string): string {
  const digits = extractDigits(bizNumber);

  if (digits.length !== 10) {
    return digits.replace(/./g, '*');
  }

  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-***${digits.slice(8)}`;
}