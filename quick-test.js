// 빠른 테스트 - Node.js에서 바로 실행
const {
  normalizeCard,
  normalizeAccount,
  normalizeBizNumber,
  normalizeAmount,
  detectFinancialData
} = require('./dist/index.cjs');

console.log('🎯 간단한 테스트 시작!\n');

// 1. 카드번호 테스트
console.log('💳 카드번호 테스트:');
const cardResult = normalizeCard('4532-0151-1283-0366');
console.log(JSON.stringify(cardResult, null, 2));

// 2. 계좌번호 테스트
console.log('\n🏦 계좌번호 테스트:');
const accountResult = normalizeAccount('123-456789-01234');
console.log(JSON.stringify(accountResult, null, 2));

// 3. 사업자등록번호 테스트
console.log('\n🏢 사업자등록번호 테스트:');
const bizResult = normalizeBizNumber('123-45-67890');
console.log(JSON.stringify(bizResult, null, 2));

// 4. 금액 테스트
console.log('\n💰 금액 테스트:');
console.log('1만원:', normalizeAmount('1만원'));
console.log('₩50,000:', normalizeAmount('₩50,000'));

// 5. 자동 감지 테스트
console.log('\n🔍 자동 감지 테스트:');
const text = '카드: 4532-0151-1283-0366, 금액: 5만원';
const detected = detectFinancialData(text);
console.log('감지된 항목:', detected.detected.length, '개');
detected.detected.forEach((item, i) => {
  console.log(`${i+1}. ${item.type}: ${item.value} (신뢰도: ${item.confidence})`);
});

console.log('\n✅ 테스트 완료!');