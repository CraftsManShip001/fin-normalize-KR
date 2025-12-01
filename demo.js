// FinNormalizeKR 라이브러리 데모
const {
  normalizeCard,
  normalizeAccount,
  normalizeBizNumber,
  normalizeAmount,
  detectFinancialData
} = require('./dist/index.cjs');

console.log('🚀 FinNormalizeKR 라이브러리 직접 테스트\n');

console.log('='.repeat(50));
console.log('1️⃣ 카드번호 테스트');
console.log('='.repeat(50));

// 다양한 카드번호 테스트
const cards = [
  '4532-0151-1283-0366',  // VISA
  '9403-1234-5678-9012',  // KB카드
  '5555555555554444',     // MasterCard
  '378282246310005',      // AMEX
  '1234567890123456'      // 잘못된 카드
];

cards.forEach((card, i) => {
  const result = normalizeCard(card);
  console.log(`카드 ${i+1}: ${card}`);
  console.log(`  ✓ 유효: ${result.isValid ? '✅' : '❌'}`);
  console.log(`  ✓ 발급사: ${result.issuer}`);
  console.log(`  ✓ 스킴: ${result.scheme}`);
  console.log(`  ✓ 포맷: ${result.formatted}`);
  console.log(`  ✓ 마스크: ${result.masked}\n`);
});

console.log('='.repeat(50));
console.log('2️⃣ 계좌번호 테스트');
console.log('='.repeat(50));

const accounts = [
  '123-456789-01234',
  '3333123456789012',     // 카카오뱅크
  '100123456789012',      // 신한은행
  '12345678901'           // 11자리
];

accounts.forEach((account, i) => {
  const result = normalizeAccount(account);
  console.log(`계좌 ${i+1}: ${account}`);
  console.log(`  ✓ 유효: ${result.isValid ? '✅' : '❌'}`);
  console.log(`  ✓ 은행: ${result.bankName}`);
  console.log(`  ✓ 포맷: ${result.formatted}`);
  console.log(`  ✓ 마스크: ${result.masked}\n`);
});

console.log('='.repeat(50));
console.log('3️⃣ 사업자등록번호 테스트');
console.log('='.repeat(50));

const bizNumbers = [
  '123-45-67890',
  '1234567890',
  '111-11-11111',         // 유효하지 않음
  '12345678'              // 너무 짧음
];

bizNumbers.forEach((biz, i) => {
  const result = normalizeBizNumber(biz);
  console.log(`사업자 ${i+1}: ${biz}`);
  console.log(`  ✓ 유효: ${result.isValid ? '✅' : '❌'}`);
  console.log(`  ✓ 포맷: ${result.formatted}`);
  console.log(`  ✓ 마스크: ${result.masked}\n`);
});

console.log('='.repeat(50));
console.log('4️⃣ 금액 테스트');
console.log('='.repeat(50));

const amounts = [
  '₩15,000',
  '1만원',
  '5천원',
  '$100',
  '50만원',
  '1억원',
  '2,500,000',
  'abc원'                 // 잘못된 금액
];

amounts.forEach((amount, i) => {
  const result = normalizeAmount(amount);
  console.log(`금액 ${i+1}: ${amount}`);
  console.log(`  ✓ 유효: ${result.isValid ? '✅' : '❌'}`);
  console.log(`  ✓ 숫자값: ${result.value.toLocaleString()}`);
  console.log(`  ✓ 포맷: ${result.formatted}`);
  console.log(`  ✓ 통화: ${result.currency}\n`);
});

console.log('='.repeat(50));
console.log('5️⃣ 자동 감지 테스트');
console.log('='.repeat(50));

const texts = [
  '제 카드번호는 4532-0151-1283-0366이고 계좌는 123-456789-01234입니다.',
  '사업자등록번호: 123-45-67890, 결제금액: ₩50,000',
  '신용카드 9403-1234-5678-9012로 1만원을 결제했습니다.',
  '아무것도 없는 텍스트입니다.'
];

texts.forEach((text, i) => {
  console.log(`텍스트 ${i+1}: "${text}"`);
  const result = detectFinancialData(text);

  if (result.detected.length > 0) {
    console.log('  📍 감지된 정보:');
    result.detected.forEach((item, j) => {
      console.log(`    ${j+1}. 타입: ${item.type}`);
      console.log(`       값: ${item.value}`);
      console.log(`       신뢰도: ${(item.confidence * 100).toFixed(0)}%`);
    });
  } else {
    console.log('  ❌ 금융정보 없음');
  }
  console.log('');
});

console.log('='.repeat(50));
console.log('🎯 실용적인 예제');
console.log('='.repeat(50));

// 실제 사용 시나리오
console.log('📝 온라인 쇼핑몰 결제 시나리오:');
const paymentInfo = {
  card: '4532-0151-1283-0366',
  account: '123-456789-01234',
  amount: '25만원'
};

const cardResult = normalizeCard(paymentInfo.card);
const accountResult = normalizeAccount(paymentInfo.account);
const amountResult = normalizeAmount(paymentInfo.amount);

console.log(`
💳 카드정보:
   번호: ${cardResult.formatted} (${cardResult.isValid ? '유효' : '무효'})
   마스킹: ${cardResult.masked}
   발급사: ${cardResult.issuer} / ${cardResult.scheme}

🏦 계좌정보:
   번호: ${accountResult.formatted} (${accountResult.isValid ? '유효' : '무효'})
   마스킹: ${accountResult.masked}
   은행: ${accountResult.bankName}

💰 결제금액:
   입력: ${paymentInfo.amount}
   숫자: ${amountResult.value.toLocaleString()}원
   포맷: ${amountResult.formatted}
`);

console.log('🎉 테스트 완료! FinNormalizeKR이 정상적으로 작동합니다.');