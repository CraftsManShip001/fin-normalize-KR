# 📖 사용 예제

## 🚀 기본 사용법

### 카드 번호 → 은행 감지
```typescript
import { detectBankUnified } from 'fin-normalize-kr';

// KB국민카드 감지
const kbResult = detectBankUnified('4300-1234-5678-9012');
console.log(kbResult.bankName); // 'KB국민은행'
console.log(kbResult.confidence); // 'high'

// 신한카드 감지
const shinhanResult = detectBankUnified('5409123456789012');
console.log(shinhanResult.bankName); // '신한은행'
```

### 계좌 번호 → 은행 감지
```typescript
// KB국민은행 계좌
const accountResult = detectBankUnified('123-456-789012');
console.log(accountResult.bankName); // 'KB국민은행'
console.log(accountResult.source); // 'account_prefix'

// 카카오뱅크 계좌
const kakaoResult = detectBankUnified('3333-12-3456789');
console.log(kakaoResult.bankName); // '카카오뱅크'
```

## ⚛️ React 컴포넌트

### 통합 은행 감지 입력
```tsx
import { BankDetectionInput } from 'fin-normalize-kr';

function PaymentForm() {
  const [detectedBank, setDetectedBank] = useState(null);

  return (
    <div>
      <BankDetectionInput
        placeholder="카드번호 또는 계좌번호 입력"
        onBankDetected={(code, name, confidence) => {
          setDetectedBank({ name, confidence });
          console.log(`${name} 감지됨 (신뢰도: ${confidence})`);
        }}
        onTypeDetected={(isCard, isAccount) => {
          console.log(isCard ? '💳 카드' : '🏦 계좌');
        }}
      />

      {detectedBank && (
        <div className="bank-info">
          <p>감지된 은행: {detectedBank.name}</p>
          <p>신뢰도: {detectedBank.confidence}</p>
        </div>
      )}
    </div>
  );
}
```

### 카드 번호 전용 입력
```tsx
import { CardNumberInput } from 'fin-normalize-kr';

function CardForm() {
  return (
    <CardNumberInput
      autoFormat={true}
      placeholder="카드번호 입력"
      onBankDetect={(bankCode, bankName) => {
        if (bankName) {
          showNotification(`발급은행: ${bankName}`);
        } else {
          showNotification('카드 전문사입니다');
        }
      }}
      onIssuerDetect={(issuer, scheme) => {
        console.log(`카드사: ${issuer} | 브랜드: ${scheme}`);
      }}
      style={{
        padding: '12px',
        border: '2px solid #e1e5e9',
        borderRadius: '8px'
      }}
    />
  );
}
```

## 🎣 React 훅

### 실시간 은행 감지
```tsx
import { useBankDetection } from 'fin-normalize-kr';

function SmartInput() {
  const {
    value,
    setValue,
    bankName,
    confidence,
    isCardNumber,
    isAccountNumber,
    source
  } = useBankDetection('', {
    detectOnChange: true,
    minLength: 10
  });

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="금융정보 입력"
      />

      {/* 실시간 감지 결과 표시 */}
      {bankName && (
        <div className="detection-result">
          <h4>{bankName}</h4>
          <div className="badges">
            <span className={`confidence-${confidence}`}>
              {confidence === 'high' ? '높은 신뢰도' :
               confidence === 'medium' ? '보통 신뢰도' : '낮은 신뢰도'}
            </span>
            <span className="type">
              {isCardNumber ? '💳 카드' : '🏦 계좌'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
```

### 카드 번호 관리
```tsx
import { useCardNumber } from 'fin-normalize-kr';

function CardInputWithValidation() {
  const {
    value,
    setValue,
    isValid,
    bankName,
    formatted,
    masked,
    clear
  } = useCardNumber('', {
    autoFormat: true,
    validateOnChange: true
  });

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="카드번호 입력"
        className={isValid ? 'valid' : 'invalid'}
      />

      <div className="card-info">
        <p>포맷된 번호: {formatted}</p>
        <p>마스킹된 번호: {masked}</p>
        {bankName && <p>발급은행: {bankName}</p>}
        <p>유효성: {isValid ? '✅ 유효' : '❌ 무효'}</p>
      </div>

      <button onClick={clear}>초기화</button>
    </div>
  );
}
```

## 🏢 실전 사용 사례

### 1. 이커머스 결제 페이지
```tsx
import { useBankDetection, normalizeCard } from 'fin-normalize-kr';

function CheckoutPayment() {
  const { value, setValue, bankName, isCardNumber } = useBankDetection();
  const [paymentMethod, setPaymentMethod] = useState('card');

  const handleSubmit = () => {
    if (isCardNumber) {
      const cardInfo = normalizeCard(value);
      if (cardInfo.isValid) {
        processPayment({
          cardNumber: cardInfo.formatted,
          bankName: cardInfo.bankName,
          issuer: cardInfo.issuer
        });
      }
    }
  };

  return (
    <div className="checkout-form">
      <h3>결제 정보</h3>

      <label>
        <input
          type="radio"
          checked={paymentMethod === 'card'}
          onChange={() => setPaymentMethod('card')}
        />
        카드 결제
      </label>

      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="카드번호 입력"
        disabled={paymentMethod !== 'card'}
      />

      {bankName && (
        <div className="bank-chip">
          <img src={getBankLogo(bankName)} alt={bankName} />
          <span>{bankName}</span>
        </div>
      )}

      <button
        onClick={handleSubmit}
        disabled={!isCardNumber || !bankName}
      >
        결제하기
      </button>
    </div>
  );
}
```

### 2. 핀테크 송금 서비스
```tsx
import { useBankDetection } from 'fin-normalize-kr';

function TransferForm() {
  const {
    value: recipient,
    setValue: setRecipient,
    bankName: recipientBank,
    confidence,
    isAccountNumber
  } = useBankDetection();

  const [amount, setAmount] = useState('');
  const [canTransfer, setCanTransfer] = useState(false);

  useEffect(() => {
    setCanTransfer(
      recipientBank &&
      confidence === 'high' &&
      isAccountNumber &&
      amount
    );
  }, [recipientBank, confidence, isAccountNumber, amount]);

  const handleTransfer = () => {
    if (canTransfer) {
      showConfirmation(
        `${recipientBank}으로 ${amount}원을 송금하시겠습니까?`
      );
    }
  };

  return (
    <div className="transfer-form">
      <h2>계좌 송금</h2>

      <div className="form-group">
        <label>받는 분 계좌번호</label>
        <input
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          placeholder="계좌번호 입력"
        />

        {recipientBank && (
          <div className={`bank-detected confidence-${confidence}`}>
            <span className="bank-name">{recipientBank}</span>
            <span className="confidence-badge">
              {confidence === 'high' ? '인증됨' : '추정'}
            </span>
          </div>
        )}
      </div>

      <div className="form-group">
        <label>송금 금액</label>
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="금액 입력"
          type="number"
        />
      </div>

      <button
        onClick={handleTransfer}
        disabled={!canTransfer}
        className={canTransfer ? 'primary' : 'disabled'}
      >
        송금하기
      </button>
    </div>
  );
}
```

### 3. 관리자 대시보드 - 거래 분석
```typescript
import { detectBankUnified, normalizeCard } from 'fin-normalize-kr';

interface Transaction {
  id: string;
  paymentInfo: string;
  amount: number;
  timestamp: Date;
}

function analyzeTransactions(transactions: Transaction[]) {
  const analysis = transactions.map(tx => {
    const detection = detectBankUnified(tx.paymentInfo);
    const isCard = detection.source === 'card_bin';

    return {
      ...tx,
      bankName: detection.bankName,
      paymentType: isCard ? 'card' : 'account',
      confidence: detection.confidence,
      additionalInfo: isCard
        ? normalizeCard(tx.paymentInfo)
        : null
    };
  });

  // 은행별 거래량 분석
  const bankStats = analysis.reduce((acc, tx) => {
    if (tx.bankName) {
      acc[tx.bankName] = (acc[tx.bankName] || 0) + tx.amount;
    }
    return acc;
  }, {} as Record<string, number>);

  return { analysis, bankStats };
}

// 사용 예제
const { analysis, bankStats } = analyzeTransactions(dailyTransactions);
console.log('은행별 거래량:', bankStats);
// { 'KB국민은행': 15000000, '신한은행': 8500000, ... }
```

### 4. 개인정보 자동 마스킹
```typescript
import { detectFinancialData } from 'fin-normalize-kr';

function autoMaskSensitiveData(chatMessage: string): string {
  const detectedData = detectFinancialData(chatMessage);

  let maskedMessage = chatMessage;

  detectedData.forEach(info => {
    // 감지된 금융 정보를 마스킹된 버전으로 교체
    maskedMessage = maskedMessage.replace(info.value, info.masked);
  });

  return maskedMessage;
}

// 사용 예제
const originalMessage = "제 카드번호는 4300-1234-5678-9012이고 계좌는 123-456-789012 입니다.";
const maskedMessage = autoMaskSensitiveData(originalMessage);
console.log(maskedMessage);
// "제 카드번호는 4300-****-****-9012이고 계좌는 123-******-012 입니다."
```

## 🎨 CSS 스타일링 예제

```css
/* 은행 감지 결과 스타일 */
.bank-detected {
  display: flex;
  align-items: center;
  margin-top: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
}

.confidence-high {
  background-color: #d4edda;
  border-left: 4px solid #28a745;
  color: #155724;
}

.confidence-medium {
  background-color: #fff3cd;
  border-left: 4px solid #ffc107;
  color: #856404;
}

.confidence-low {
  background-color: #f8d7da;
  border-left: 4px solid #dc3545;
  color: #721c24;
}

/* 카드 타입별 스타일 */
.card-visa { color: #1a1f71; }
.card-mastercard { color: #eb001b; }
.card-bc { color: #003da6; }

/* 은행별 브랜드 컬러 */
.bank-kb { color: #6b4423; }
.bank-shinhan { color: #0046ff; }
.bank-woori { color: #1e3a8a; }
.bank-hana { color: #00a651; }
.bank-kakao { color: #fee500; }
```

더 많은 예제와 문서는 [GitHub Repository](https://github.com/CraftsManShip001/fin-normalize-KR)에서 확인하세요! 🚀