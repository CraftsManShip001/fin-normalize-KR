/**
 * 사업자등록번호 유효성 검증 (간단 버전)
 * 실제 한국 사업자등록번호 알고리즘은 복잡하므로 기본적인 형식 검증만 수행
 */
export function validateBizNumber(bizNumber: string): boolean {
  const digits = bizNumber.replace(/\D/g, '');

  // 10자리 숫자인지 확인
  if (digits.length !== 10) {
    return false;
  }

  // 모든 자리수가 같은 숫자는 유효하지 않음
  if (/^(\d)\1{9}$/.test(digits)) {
    return false;
  }

  // 기본적인 패턴 검증
  return true;
}