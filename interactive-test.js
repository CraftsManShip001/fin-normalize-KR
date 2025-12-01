// 인터랙티브 테스트 - 사용자 입력 받기
const readline = require('readline');
const {
  normalizeCard,
  normalizeAccount,
  normalizeBizNumber,
  normalizeAmount,
  detectFinancialData
} = require('./dist/index.cjs');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🎮 FinNormalizeKR 인터랙티브 테스트');
console.log('원하는 테스트를 선택하세요:\n');

function showMenu() {
  console.log('1️⃣ 카드번호 테스트');
  console.log('2️⃣ 계좌번호 테스트');
  console.log('3️⃣ 사업자등록번호 테스트');
  console.log('4️⃣ 금액 테스트');
  console.log('5️⃣ 자동 감지 테스트');
  console.log('6️⃣ 모든 기능 한번에 테스트');
  console.log('0️⃣ 종료\n');

  rl.question('선택하세요 (0-6): ', (choice) => {
    handleChoice(choice);
  });
}

function handleChoice(choice) {
  switch(choice) {
    case '1':
      testCard();
      break;
    case '2':
      testAccount();
      break;
    case '3':
      testBizNumber();
      break;
    case '4':
      testAmount();
      break;
    case '5':
      testDetection();
      break;
    case '6':
      testAll();
      break;
    case '0':
      console.log('👋 테스트 종료!');
      rl.close();
      break;
    default:
      console.log('❌ 잘못된 선택입니다.');
      showMenu();
  }
}

function testCard() {
  console.log('\n💳 카드번호를 입력하세요 (예: 4532-0151-1283-0366):');
  rl.question('> ', (input) => {
    const result = normalizeCard(input);
    console.log('\n📊 결과:');
    console.log(`✓ 유효성: ${result.isValid ? '✅ 유효' : '❌ 무효'}`);
    console.log(`✓ 포맷: ${result.formatted}`);
    console.log(`✓ 마스크: ${result.masked}`);
    console.log(`✓ 발급사: ${result.issuer}`);
    console.log(`✓ 스킴: ${result.scheme}\n`);
    showMenu();
  });
}

function testAccount() {
  console.log('\n🏦 계좌번호를 입력하세요 (예: 123-456789-01234):');
  rl.question('> ', (input) => {
    const result = normalizeAccount(input);
    console.log('\n📊 결과:');
    console.log(`✓ 유효성: ${result.isValid ? '✅ 유효' : '❌ 무효'}`);
    console.log(`✓ 포맷: ${result.formatted}`);
    console.log(`✓ 마스크: ${result.masked}`);
    console.log(`✓ 은행: ${result.bankName}\n`);
    showMenu();
  });
}

function testBizNumber() {
  console.log('\n🏢 사업자등록번호를 입력하세요 (예: 123-45-67890):');
  rl.question('> ', (input) => {
    const result = normalizeBizNumber(input);
    console.log('\n📊 결과:');
    console.log(`✓ 유효성: ${result.isValid ? '✅ 유효' : '❌ 무효'}`);
    console.log(`✓ 포맷: ${result.formatted}`);
    console.log(`✓ 마스크: ${result.masked}\n`);
    showMenu();
  });
}

function testAmount() {
  console.log('\n💰 금액을 입력하세요 (예: 1만원, ₩50,000):');
  rl.question('> ', (input) => {
    const result = normalizeAmount(input);
    console.log('\n📊 결과:');
    console.log(`✓ 유효성: ${result.isValid ? '✅ 유효' : '❌ 무효'}`);
    console.log(`✓ 숫자값: ${result.value.toLocaleString()}원`);
    console.log(`✓ 포맷: ${result.formatted}`);
    console.log(`✓ 통화: ${result.currency}\n`);
    showMenu();
  });
}

function testDetection() {
  console.log('\n🔍 금융 정보가 포함된 텍스트를 입력하세요:');
  console.log('예: "카드 4532-0151-1283-0366으로 5만원 결제"');
  rl.question('> ', (input) => {
    const result = detectFinancialData(input);
    console.log('\n📊 감지 결과:');
    if (result.detected.length === 0) {
      console.log('❌ 금융 정보를 찾을 수 없습니다.');
    } else {
      console.log(`✅ ${result.detected.length}개의 금융 정보 감지:`);
      result.detected.forEach((item, i) => {
        console.log(`  ${i+1}. ${item.type}: ${item.value} (신뢰도: ${Math.round(item.confidence * 100)}%)`);
      });
    }
    console.log('');
    showMenu();
  });
}

function testAll() {
  console.log('\n🎯 전체 기능 테스트:');
  console.log('카드: 4532-0151-1283-0366');
  console.log('결과:', JSON.stringify(normalizeCard('4532-0151-1283-0366'), null, 2));

  console.log('\n계좌: 123-456789-01234');
  console.log('결과:', JSON.stringify(normalizeAccount('123-456789-01234'), null, 2));

  console.log('\n사업자: 123-45-67890');
  console.log('결과:', JSON.stringify(normalizeBizNumber('123-45-67890'), null, 2));

  console.log('\n금액: 5만원');
  console.log('결과:', JSON.stringify(normalizeAmount('5만원'), null, 2));

  console.log('\n자동감지: "카드 4532-0151-1283-0366으로 5만원 결제"');
  const detected = detectFinancialData('카드 4532-0151-1283-0366으로 5만원 결제');
  console.log('결과:', JSON.stringify(detected.detected, null, 2));

  console.log('\n');
  showMenu();
}

// 시작
showMenu();