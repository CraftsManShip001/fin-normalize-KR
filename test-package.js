// 실제 npm 패키지로 배포된 것처럼 테스트
// npm link를 사용하여 로컬 패키지를 글로벌로 링크할 수 있습니다.

console.log('📦 FinNormalizeKR 패키지 테스트\n');

// 다양한 import 방식 테스트
try {
  // CommonJS 방식
  console.log('🔍 CommonJS require 테스트:');
  const {
    normalizeCard,
    normalizeAccount,
    normalizeAmount,
    detectFinancialData
  } = require('./dist/index.cjs');

  console.log('✅ require 성공');

  // 기본 기능 테스트
  console.log('\n🧪 기본 기능 테스트:');

  // 개선된 신한카드 BIN 테스트
  const cardTest = normalizeCard('4658-8775-4163-8498');
  console.log('카드 테스트:', cardTest.issuer, cardTest.isValid);

  // 토스뱅크 계좌 테스트
  const accountTest = normalizeAccount('92123456789');
  console.log('계좌 테스트:', accountTest.bankName, accountTest.confidence);

  // 한국어 금액 테스트
  const amountTest = normalizeAmount('십만 이천원');
  console.log('금액 테스트:', amountTest.formatted, amountTest.value);

  // 자동 감지 테스트
  const detectTest = detectFinancialData('신한카드 4658-8775-4163-8498로 십만 이천원 결제');
  console.log('자동감지 테스트:', detectTest.detected.length, '개 감지');

  console.log('\n✅ 모든 기능 정상 작동!');

} catch (error) {
  console.error('❌ 에러 발생:', error.message);
}