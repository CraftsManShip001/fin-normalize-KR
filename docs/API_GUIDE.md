# API Reference Guide

## 🚀 Quick Start

```typescript
import {
  normalizeCard,
  detectBankUnified,
  useBankDetection,
  BankDetectionInput
} from 'fin-normalize-kr';

// 카드 번호 처리
const cardInfo = normalizeCard('4300-1234-5678-9012');
console.log(cardInfo.bankName); // 'KB국민은행'

// 통합 은행 감지
const bankInfo = detectBankUnified('123-456-789012');
console.log(bankInfo.confidence); // 'high'
```

## 📋 Core Functions

### `normalizeCard(input: string): CardInfo`
카드번호 완전 처리 (검증, 포맷팅, 마스킹, 은행 감지)

```typescript
const result = normalizeCard('4300123456789012');
// {
//   isValid: true,
//   scheme: 'visa',
//   issuer: 'kb',
//   bankCode: 'kb',
//   bankName: 'KB국민은행',
//   formatted: '4300-1234-5678-9012',
//   masked: '4300-****-****-9012',
//   digits: '4300123456789012'
// }
```

### `detectBankUnified(input: string): UnifiedBankDetectionResult`
카드번호/계좌번호에서 통합 은행 감지

```typescript
const result = detectBankUnified('4300-1234-5678-9012');
// {
//   bankCode: 'kb',
//   bankName: 'KB국민은행',
//   confidence: 'high',
//   source: 'card_bin',
//   additionalInfo: {
//     cardIssuer: 'kb',
//     cardScheme: 'visa'
//   }
// }
```

### `detectBankFromCard(cardNumber: string)`
카드번호에서 은행 정보만 추출

### `normalizeAccount(input: string): AccountInfo`
계좌번호 완전 처리

### `normalizeBizNumber(input: string): BizNumberInfo`
사업자등록번호 완전 처리

### `normalizeAmount(input: string): AmountInfo`
금액 정규화 (한국어 단위 지원)

## 🎣 React Hooks

### `useBankDetection(initialValue?, options?): UseBankDetectionResult`
실시간 은행 감지 훅

```tsx
function BankForm() {
  const {
    value,
    setValue,
    bankName,
    confidence,
    isCardNumber,
    isAccountNumber
  } = useBankDetection();

  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="카드번호 또는 계좌번호 입력"
    />
  );
}
```

**Options:**
- `detectOnChange: boolean` - 자동 감지 활성화 (기본값: true)
- `minLength: number` - 최소 입력 길이 (기본값: 10)

### `useCardNumber(initialValue?, options?): UseCardNumberResult`
카드번호 입력 관리 훅

```tsx
function CardForm() {
  const {
    value,
    setValue,
    isValid,
    bankName,
    formatted,
    masked
  } = useCardNumber();

  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="카드번호 입력"
    />
  );
}
```

## 🧩 React Components

### `<BankDetectionInput />`
자동 은행 감지 입력 컴포넌트

```tsx
<BankDetectionInput
  placeholder="계좌번호 또는 카드번호 입력"
  onBankDetected={(code, name, confidence) => {
    console.log(`${name} 감지 (신뢰도: ${confidence})`);
  }}
  onTypeDetected={(isCard, isAccount) => {
    console.log(`타입: ${isCard ? '카드' : '계좌'}`);
  }}
/>
```

**Props:**
- `placeholder?: string` - 입력 필드 placeholder
- `className?: string` - CSS 클래스명
- `style?: React.CSSProperties` - 인라인 스타일
- `disabled?: boolean` - 비활성화 상태
- `detectOnChange?: boolean` - 자동 감지 활성화
- `minLength?: number` - 최소 감지 길이
- `onBankDetected?: (bankCode, bankName, confidence) => void` - 은행 감지 콜백
- `onTypeDetected?: (isCard, isAccount) => void` - 타입 감지 콜백
- `onValueChange?: (value, bankInfo) => void` - 값 변경 콜백

### `<CardNumberInput />`
카드번호 전용 입력 컴포넌트

```tsx
<CardNumberInput
  autoFormat={true}
  validateOnChange={true}
  onBankDetect={(code, name) => {
    console.log(`발급은행: ${name}`);
  }}
  onIssuerDetect={(issuer, scheme) => {
    console.log(`카드사: ${issuer} ${scheme}`);
  }}
/>
```

## 🎯 Type Definitions

### `UnifiedBankDetectionResult`
```typescript
interface UnifiedBankDetectionResult {
  bankCode: string | null;
  bankName: string | null;
  confidence: 'high' | 'medium' | 'low';
  source: 'account_prefix' | 'account_length' | 'card_bin' | 'unknown';
  additionalInfo?: {
    accountLength?: number;
    cardIssuer?: string;
    cardScheme?: string;
  };
}
```

### `CardInfo`
```typescript
interface CardInfo {
  isValid: boolean;
  scheme: CardScheme;
  issuer: CardIssuer;
  formatted: string;
  masked: string;
  digits: string;
  bankCode?: string | null;
  bankName?: string | null;
}
```

### `AccountInfo`
```typescript
interface AccountInfo {
  isValid: boolean;
  bankCode: string;
  bankName: string;
  formatted: string;
  masked: string;
  digits: string;
}
```

## 🏦 Supported Banks & Cards

### 은행계열 카드사 (은행 정보 제공)
- KB국민카드 → KB국민은행
- 신한카드 → 신한은행
- 우리카드 → 우리금융그룹
- 하나카드 → 하나금융그룹
- 농협카드 → NH농협은행
- IBK기업은행카드 → 기업은행
- 카카오뱅크카드 → 카카오뱅크

### 카드전문사 (카드사 정보만 제공)
- 삼성카드
- 현대카드
- 롯데카드
- 씨티카드
- BC카드

### 은행 계좌
- KB국민은행 (prefix: 123, 456, 789)
- 신한은행 (prefix: 100, 110, 140)
- 우리은행 (prefix: 101, 102, 103)
- 하나은행 (prefix: 128, 129, 130)
- 농협은행 (prefix: 111, 112, 113)
- 기업은행 (prefix: 104, 105, 106)
- 한국산업은행 (prefix: 002, 003, 004)
- 카카오뱅크 (prefix: 3333)
- 케이뱅크 (prefix: 1001, 1002)
- 토스뱅크 (prefix: 92)

## 🔍 Detection Confidence Levels

### `high` (높은 신뢰도)
- 카드 BIN 매칭
- 계좌번호 PREFIX 매칭
- 정확한 패턴 일치

### `medium` (보통 신뢰도)
- 계좌번호 길이 기반 추정
- 부분적 패턴 매칭

### `low` (낮은 신뢰도)
- 매칭 실패
- 입력값 부족

## 🚀 Advanced Usage

### 배치 처리
```typescript
const cardNumbers = [
  '4300123456789012',
  '5409123456789012',
  '9403123456789012'
];

const results = cardNumbers.map(card => ({
  original: card,
  ...normalizeCard(card)
}));
```

### 에러 처리
```typescript
try {
  const result = detectBankUnified(userInput);
  if (result.confidence === 'low') {
    console.warn('은행을 정확히 감지할 수 없습니다');
  }
} catch (error) {
  console.error('입력 처리 중 오류:', error);
}
```

### 커스텀 검증
```typescript
function isHighConfidenceBank(input: string): boolean {
  const result = detectBankUnified(input);
  return result.confidence === 'high' && result.bankCode !== null;
}
```

## 📊 Performance Tips

1. **메모이제이션 활용**
```typescript
const memoizedDetection = useMemo(() =>
  detectBankUnified(input), [input]
);
```

2. **debounce 적용**
```typescript
const debouncedSetValue = useDebounce(setValue, 300);
```

3. **최소 길이 설정**
```typescript
const { detection } = useBankDetection('', { minLength: 12 });
```

## 🔧 Configuration

### TypeScript 설정
```json
{
  "compilerOptions": {
    "strict": true,
    "moduleResolution": "bundler"
  }
}
```

### Webpack/Vite 최적화
트리 쉐이킹이 자동으로 적용되어 사용하지 않는 코드는 번들에서 제외됩니다.

---

더 자세한 정보는 [GitHub Repository](https://github.com/CraftsManShip001/fin-normalize-KR)를 참고하세요.