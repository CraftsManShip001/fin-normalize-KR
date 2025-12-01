import {
  normalizeCard,
  normalizeAccount,
  normalizeBizNumber,
  normalizeAmount,
  detectFinancialData,
  CardInfo,
  AccountInfo,
  BizNumberInfo,
  AmountInfo
} from './src/index';

console.log('TypeScript 타입 안정성 테스트\n');

// 타입 정의 테스트
const cardResult: CardInfo = normalizeCard('4532-0151-1283-0366');
const accountResult: AccountInfo = normalizeAccount('123-456789-01234');
const bizResult: BizNumberInfo = normalizeBizNumber('123-45-67890');
const amountResult: AmountInfo = normalizeAmount('₩50,000');

console.log('카드 타입 정보:');
console.log(`   isValid: ${cardResult.isValid} (${typeof cardResult.isValid})`);
console.log(`   scheme: ${cardResult.scheme} (${typeof cardResult.scheme})`);
console.log(`   issuer: ${cardResult.issuer} (${typeof cardResult.issuer})`);
console.log(`   formatted: ${cardResult.formatted} (${typeof cardResult.formatted})`);

console.log('\n계좌 타입 정보:');
console.log(`   isValid: ${accountResult.isValid} (${typeof accountResult.isValid})`);
console.log(`   bank: ${accountResult.bank} (${typeof accountResult.bank})`);
console.log(`   bankName: ${accountResult.bankName} (${typeof accountResult.bankName})`);

console.log('\n사업자등록번호 타입 정보:');
console.log(`   isValid: ${bizResult.isValid} (${typeof bizResult.isValid})`);
console.log(`   formatted: ${bizResult.formatted} (${typeof bizResult.formatted})`);

console.log('\n금액 타입 정보:');
console.log(`   isValid: ${amountResult.isValid} (${typeof amountResult.isValid})`);
console.log(`   value: ${amountResult.value} (${typeof amountResult.value})`);
console.log(`   currency: ${amountResult.currency} (${typeof amountResult.currency})`);

// 자동 감지 타입 테스트
const detectResult = detectFinancialData('카드: 4532-0151-1283-0366, 금액: ₩10,000');
console.log('\n자동 감지 타입 정보:');
console.log(`   원본: ${detectResult.original} (${typeof detectResult.original})`);
console.log(`   감지된 개수: ${detectResult.detected.length} (${typeof detectResult.detected.length})`);

detectResult.detected.forEach((item, i) => {
  console.log(`   감지${i+1}:`);
  console.log(`     type: ${item.type} (${typeof item.type})`);
  console.log(`     confidence: ${item.confidence} (${typeof item.confidence})`);
  console.log(`     position.start: ${item.position.start} (${typeof item.position.start})`);
});

// 실제 사용 케이스 - 폼 검증 함수
function validatePaymentForm(data: {
  cardNumber: string;
  accountNumber: string;
  bizNumber: string;
  amount: string;
}) {
  console.log('\n결제 폼 검증:');

  const card = normalizeCard(data.cardNumber);
  const account = normalizeAccount(data.accountNumber);
  const biz = normalizeBizNumber(data.bizNumber);
  const amount = normalizeAmount(data.amount);

  const isValid = card.isValid && account.isValid && biz.isValid && amount.isValid;

  console.log(`카드: ${card.isValid ? '유효' : '무효'} ${card.formatted}`);
  console.log(`계좌: ${account.isValid ? '유효' : '무효'} ${account.formatted}`);
  console.log(`사업자: ${biz.isValid ? '유효' : '무효'} ${biz.formatted}`);
  console.log(`금액: ${amount.isValid ? '유효' : '무효'} ${amount.formatted}`);
  console.log(`전체 유효성: ${isValid ? '유효 통과' : '무효 실패'}`);

  return {
    isValid,
    card: card.formatted,
    cardMasked: card.masked,
    account: account.formatted,
    accountMasked: account.masked,
    bizNumber: biz.formatted,
    bizMasked: biz.masked,
    amount: amount.value,
    amountFormatted: amount.formatted
  };
}

const formData = {
  cardNumber: '4532-0151-1283-0366',
  accountNumber: '123-456789-01234',
  bizNumber: '123-45-67890',
  amount: '50만원'
};

const validationResult = validatePaymentForm(formData);
console.log('\n 검증 결과:', JSON.stringify(validationResult, null, 2));

console.log('\n TypeScript 컴파일 성공! 모든 타입이 정확합니다.');