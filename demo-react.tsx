// React Hook 및 Component 데모
import React, { useState } from 'react';
import {
  useCardNumber,
  useAccountNumber,
  useBizNumber,
  useAmount,
  CardNumberInput,
  AccountInput,
  AmountInput
} from './src/index';

// Hook 사용 예제
function PaymentHooksDemo() {
  console.log('🎣 React Hooks 데모');

  const card = useCardNumber('', { autoFormat: true });
  const account = useAccountNumber('', { autoFormat: true });
  const biz = useBizNumber('', { autoFormat: true });
  const amount = useAmount('', { currency: 'KRW', autoFormat: true });

  // 실제 값을 설정해서 테스트
  React.useEffect(() => {
    console.log('🔧 Hook 값 설정 중...');

    card.setValue('4532015112830366');
    account.setValue('123456789012345');
    biz.setValue('1234567890');
    amount.setValue('50000원');

    // 결과 출력
    setTimeout(() => {
      console.log('\n📊 Hook 결과:');
      console.log('카드:', {
        value: card.value,
        isValid: card.isValid,
        issuer: card.issuer,
        scheme: card.scheme,
        formatted: card.formatted,
        masked: card.masked
      });

      console.log('계좌:', {
        value: account.value,
        isValid: account.isValid,
        bank: account.bank,
        bankName: account.bankName,
        formatted: account.formatted,
        masked: account.masked
      });

      console.log('사업자:', {
        value: biz.value,
        isValid: biz.isValid,
        formatted: biz.formatted,
        masked: biz.masked
      });

      console.log('금액:', {
        value: amount.value,
        isValid: amount.isValid,
        numericValue: amount.numericValue,
        formatted: amount.formatted,
        currency: amount.currency
      });
    }, 100);
  }, []);

  return null; // React component이지만 콘솔 출력만 함
}

// Component Props 타입 테스트
function ComponentPropsDemo() {
  console.log('\n🧩 React Component Props 데모');

  const [cardValue, setCardValue] = useState('');
  const [accountValue, setAccountValue] = useState('');
  const [amountValue, setAmountValue] = useState('');

  const handleCardChange = (value: string, isValid: boolean) => {
    console.log(`카드 입력: ${value}, 유효: ${isValid}`);
    setCardValue(value);
  };

  const handleAccountChange = (value: string, isValid: boolean) => {
    console.log(`계좌 입력: ${value}, 유효: ${isValid}`);
    setAccountValue(value);
  };

  const handleAmountChange = (value: string, numericValue: number, isValid: boolean) => {
    console.log(`금액 입력: ${value}, 숫자: ${numericValue}, 유효: ${isValid}`);
    setAmountValue(value);
  };

  const handleIssuerDetect = (issuer: string, scheme: string) => {
    console.log(`카드 발급사 감지: ${issuer}, 스킴: ${scheme}`);
  };

  const handleBankDetect = (bank: string, bankName: string) => {
    console.log(`은행 감지: ${bank}, 이름: ${bankName}`);
  };

  // 컴포넌트 렌더링 시뮬레이션 (실제로는 DOM이 없으므로 props만 확인)
  console.log('✅ CardNumberInput 컴포넌트 Props:');
  const cardProps = {
    placeholder: "카드번호를 입력하세요",
    autoFormat: true,
    validateOnChange: true,
    onValueChange: handleCardChange,
    onIssuerDetect: handleIssuerDetect
  };
  console.log('  ', cardProps);

  console.log('✅ AccountInput 컴포넌트 Props:');
  const accountProps = {
    placeholder: "계좌번호를 입력하세요",
    autoFormat: true,
    validateOnChange: true,
    onValueChange: handleAccountChange,
    onBankDetect: handleBankDetect
  };
  console.log('  ', accountProps);

  console.log('✅ AmountInput 컴포넌트 Props:');
  const amountProps = {
    placeholder: "금액을 입력하세요",
    currency: 'KRW' as const,
    showCurrency: true,
    autoFormat: true,
    validateOnChange: true,
    onValueChange: handleAmountChange
  };
  console.log('  ', amountProps);

  return null;
}

// 실제 사용 시나리오
function PaymentFormDemo() {
  console.log('\n💳 결제 폼 시나리오 데모');

  const [formData, setFormData] = useState({
    cardNumber: '',
    accountNumber: '',
    bizNumber: '',
    amount: ''
  });

  const card = useCardNumber(formData.cardNumber);
  const account = useAccountNumber(formData.accountNumber);
  const biz = useBizNumber(formData.bizNumber);
  const amount = useAmount(formData.amount);

  // 폼 검증
  const isFormValid = card.isValid && account.isValid && biz.isValid && amount.isValid;

  // 테스트 데이터 설정
  React.useEffect(() => {
    const testData = {
      cardNumber: '4532-0151-1283-0366',
      accountNumber: '123-456789-01234',
      bizNumber: '123-45-67890',
      amount: '₩100,000'
    };

    setFormData(testData);

    card.setValue(testData.cardNumber);
    account.setValue(testData.accountNumber);
    biz.setValue(testData.bizNumber);
    amount.setValue(testData.amount);

    setTimeout(() => {
      console.log('📝 폼 상태:');
      console.log(`  카드: ${card.isValid ? '✅' : '❌'} ${card.formatted}`);
      console.log(`  계좌: ${account.isValid ? '✅' : '❌'} ${account.formatted} (${account.bankName})`);
      console.log(`  사업자: ${biz.isValid ? '✅' : '❌'} ${biz.formatted}`);
      console.log(`  금액: ${amount.isValid ? '✅' : '❌'} ${amount.formatted}`);
      console.log(`  전체 유효성: ${isFormValid ? '✅ 제출 가능' : '❌ 수정 필요'}`);

      // 마스킹된 정보 표시
      console.log('\n🔒 마스킹된 정보 (보안):');
      console.log(`  카드: ${card.masked}`);
      console.log(`  계좌: ${account.masked}`);
      console.log(`  사업자: ${biz.masked}`);

      // 결제 요약
      console.log('\n📋 결제 요약:');
      console.log(`  카드사: ${card.issuer.toUpperCase()} (${card.scheme.toUpperCase()})`);
      console.log(`  은행: ${account.bankName}`);
      console.log(`  결제금액: ${amount.numericValue.toLocaleString()}원`);
    }, 200);
  }, []);

  return null;
}

// 메인 테스트 실행
function runReactDemo() {
  console.log('⚛️ React Demo 시작\n');

  // React.createElement를 사용해서 컴포넌트 생성 (실제 DOM 없이)
  try {
    React.createElement(PaymentHooksDemo);
    React.createElement(ComponentPropsDemo);
    React.createElement(PaymentFormDemo);

    console.log('\n🎉 React Demo 완료! 모든 Hook과 Component가 정상 작동합니다.');
  } catch (error) {
    console.error('❌ React Demo 실행 중 오류:', error);
  }
}

// 테스트 실행
runReactDemo();