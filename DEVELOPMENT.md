# 🚀 개발 가이드

## 빠른 시작

```bash
# 설치
npm install fin-normalize-kr

# 즉시 사용
import { detectBankUnified } from 'fin-normalize-kr';
const result = detectBankUnified('4300-1234-5678-9012');
console.log(result.bankName); // 'KB국민은행'
```

## 핵심 기능

### 1. 스마트 은행 감지 🎯
```typescript
// 카드번호에서 은행 자동 감지
detectBankUnified('4300-1234-5678-9012') → KB국민은행
detectBankUnified('5409-1234-5678-9012') → 신한은행

// 계좌번호에서 은행 자동 감지
detectBankUnified('123-456-789012') → KB국민은행
detectBankUnified('128-456-789012') → 하나은행
```

### 2. React 완벽 지원 ⚛️
```tsx
// 자동 은행 감지 컴포넌트
<BankDetectionInput
  onBankDetected={(code, name) => console.log(name)}
/>

// 실시간 훅
const { bankName, confidence } = useBankDetection(userInput);
```

### 3. 완전한 카드 처리 💳
```typescript
const card = normalizeCard('4300123456789012');
// {
//   bankName: 'KB국민은행',
//   scheme: 'visa',
//   formatted: '4300-1234-5678-9012',
//   masked: '4300-****-****-9012',
//   isValid: true
// }
```

## 지원 은행 및 카드

### 🏦 은행계열 카드 (은행 정보 제공)
- KB국민카드 → KB국민은행
- 신한카드 → 신한은행
- 우리카드 → 우리은행
- 하나카드 → 하나은행
- 농협카드 → 농협은행
- 카카오뱅크카드 → 카카오뱅크

### 💳 카드전문사 (카드사만 식별)
- 삼성카드, 현대카드, 롯데카드, 씨티카드

### 🏛️ 계좌번호 PREFIX
- KB: 123, 456, 789
- 신한: 100, 110, 140
- 우리: 101, 102, 103
- 하나: 128, 129, 130
- 농협: 111, 112, 113
- 카카오뱅크: 3333
- 토스뱅크: 92

## 신뢰도 시스템

### 🟢 HIGH (높음)
- BIN 코드 정확 매칭
- PREFIX 정확 매칭

### 🟡 MEDIUM (보통)
- 길이 기반 추정

### 🔴 LOW (낮음)
- 매칭 실패

## 실전 예제

### 결제 폼
```tsx
function PaymentForm() {
  const { value, setValue, bankName, isCardNumber } = useBankDetection();

  return (
    <div>
      <input value={value} onChange={e => setValue(e.target.value)} />
      {bankName && <p>발급은행: {bankName}</p>}
      {isCardNumber && <p>💳 카드번호 감지됨</p>}
    </div>
  );
}
```

### 송금 폼
```tsx
function TransferForm() {
  return (
    <BankDetectionInput
      placeholder="계좌번호 입력"
      onBankDetected={(code, name, confidence) => {
        if (confidence === 'high') {
          showConfirmation(`${name}으로 송금합니다`);
        }
      }}
    />
  );
}
```

## 성능 최적화

- ⚡ 평균 처리시간: 0.15ms (카드), 0.22ms (계좌)
- 📦 번들 크기: 74.7KB (압축)
- 🌳 트리쉐이킹 지원
- 🔄 메모이제이션 적용

## TypeScript 지원

모든 함수와 타입이 완전히 정의되어 있어 개발 경험이 뛰어납니다.

```typescript
interface UnifiedBankDetectionResult {
  bankCode: string | null;
  bankName: string | null;
  confidence: 'high' | 'medium' | 'low';
  source: 'card_bin' | 'account_prefix' | 'account_length' | 'unknown';
}
```

## 🛠 개발 환경 설정

```bash
# 레포 클론
git clone https://github.com/CraftsManShip001/fin-normalize-KR.git

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev

# 테스트 실행
npm test

# 빌드
npm run build
```

---

**한국 핀테크 생태계를 위한 필수 라이브러리** 🇰🇷

더 많은 정보: [GitHub](https://github.com/CraftsManShip001/fin-normalize-KR) | [API 문서](docs/API_GUIDE.md)