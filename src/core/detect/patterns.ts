// 금융 데터 감지 패턴
export const PATTERNS = {
  // 카드번호: 정확히 4자리씩 구분된 형태 (16자리, 15자리)
  card: /\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b|\b\d{4}[-\s]?\d{6}[-\s]?\d{5}\b/g,

  // 계좌번호: 다양한 형태 (하이픈 포함/불포함, 10~14자리)
  account: /\b\d{10,14}\b|\b\d{2,4}[-\s]\d{4,12}[-\s]\d{1,5}\b|\b\d{3}[-\s]\d{6,8}[-\s]\d{3,5}\b/g,

  // 사업자등록번호: 정확히 3자리-2자리-5자리 형태
  biz: /\b\d{3}[-\s]\d{2}[-\s]\d{5}\b/g,

  // 금액: 통화기호, 단위, 한국어 숫자 표현 포함
  amount: /(?:₩|원|\$|¥|€)\s*[\d,]+(?:\.\d{1,2})?|[\d,]+(?:\.\d{1,2})?\s*(?:원|만원|억원|달러|엔|유로|만|억|조)|(?:[일이삼사오육칠팔구십백천만억조]+\s*원)|(?:[일이삼사오육칠팔구]*[십백천만억조]+\s*(?:[일이삼사오육칠팔구]*[십백천만억]*)?\s*원)/gi,
};

// 패턴별 신뢰도 계산
export function calculateConfidence(type: string, value: string): number {
  const digits = value.replace(/\D/g, '');

  switch (type) {
    case 'card':
      // 카드번호 길이 확인
      if (digits.length >= 13 && digits.length <= 19) {
        return 0.8;
      }
      return 0.5;

    case 'account':
      // 계좌번호 길이 확인
      if (digits.length >= 10 && digits.length <= 14) {
        return 0.7;
      }
      return 0.4;

    case 'biz':
      // 사업자등록번호 길이 확인
      if (digits.length === 10) {
        return 0.9;
      }
      return 0.3;

    case 'amount':
      // 금액 패턴 확인
      if (/[₩원$¥€]/.test(value)) {
        return 0.8;
      }
      if (/\d+[만억조]/.test(value)) {
        return 0.7;
      }
      return 0.5;

    default:
      return 0;
  }
}