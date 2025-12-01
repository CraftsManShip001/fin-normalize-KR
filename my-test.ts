// TypeScript 테스트 - 타입 안정성과 함께
import {
  normalizeCard,
  normalizeAccount,
  normalizeBizNumber,
  normalizeAmount,
  detectFinancialData,
  useCardNumber,
  useAccountNumber,
  useAmount
} from './src/index';

console.log('🔷 TypeScript 테스트 시작!\n');

// 1. 카드번호 테스트 - 여러 케이스
console.log('💳 카드번호 테스트:');
const testCards = [
  '4532-0151-1283-0366',  // VISA
  '9403-1234-5678-9012',  // KB카드
  '5555-5555-5555-4444',  // MasterCard
  '1234-5678-9012-3456'   // 잘못된 카드
];

testCards.forEach(card => {
  const result = normalizeCard(card);
  console.log(`  ${card}: ${result.isValid ? '✅' : '❌'} (${result.scheme}/${result.issuer})`);
});

// 2. 계좌번호 테스트
console.log('\n🏦 계좌번호 테스트:');
const testAccounts = ['123-456789-01234', '3333-123456789012', '999-888888-77777'];

testAccounts.forEach(account => {
  const result = normalizeAccount(account);
  console.log(`  ${account}: ${result.isValid ? '✅' : '❌'} (${result.bankName})`);
});

// 3. 금액 테스트 - 다양한 형식
console.log('\n💰 금액 테스트:');
const testAmounts = ['1만원', '₩50,000', '5천원', '1억원', '2,500,000', '$100'];

testAmounts.forEach(amount => {
  const result = normalizeAmount(amount);
  console.log(`  ${amount}: ${result.isValid ? '✅' : '❌'} → ${result.formatted} (${result.value.toLocaleString()})`);
});

// 4. 자동 감지 테스트
console.log('\n🔍 자동 감지 테스트:');
const testTexts = [
  '카드번호는 4532-0151-1283-0366입니다',
  '계좌: 123-456789-01234, 금액: 5만원',
  '사업자등록번호 123-45-67890로 등록했습니다',
  '₩100,000 결제 완료'
];

testTexts.forEach(text => {
  const result = detectFinancialData(text);
  console.log(`  "${text}"`);
  console.log(`    → 감지: ${result.detected.length}개 (${result.detected.map(d => d.type).join(', ')})`);
});

// 5. 실제 사용 시나리오 - 결제 폼
console.log('\n🎯 실제 사용 시나리오:');

interface PaymentData {
  cardNumber: string;
  accountNumber: string;
  amount: string;
}

function validatePaymentForm(data: PaymentData) {
  const card = normalizeCard(data.cardNumber);
  const account = normalizeAccount(data.accountNumber);
  const amount = normalizeAmount(data.amount);

  return {
    isValid: card.isValid && account.isValid && amount.isValid,
    card: {
      formatted: card.formatted,
      masked: card.masked,
      issuer: card.issuer
    },
    account: {
      formatted: account.formatted,
      masked: account.masked,
      bank: account.bankName
    },
    amount: {
      value: amount.value,
      formatted: amount.formatted
    }
  };
}

const paymentData: PaymentData = {
  cardNumber: '4532-0151-1283-0366',
  accountNumber: '123-456789-01234',
  amount: '25만원'
};

const validation = validatePaymentForm(paymentData);
console.log('결제 폼 검증 결과:', validation.isValid ? '✅ 통과' : '❌ 실패');
console.log('상세 정보:');
console.log(`  카드: ${validation.card.masked} (${validation.card.issuer})`);
console.log(`  계좌: ${validation.account.masked} (${validation.account.bank})`);
console.log(`  금액: ${validation.amount.formatted} (${validation.amount.value.toLocaleString()}원)`);

console.log('\n✅ TypeScript 테스트 완료!');