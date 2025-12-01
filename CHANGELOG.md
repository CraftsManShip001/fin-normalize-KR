# Changelog

## [1.1.0] - 2024-12-01

### 🚀 Major Features
- **혁신적 카드 번호 → 은행 감지**: BIN 코드 기반 자동 은행 식별
- **통합 감지 API**: `detectBankUnified()` - 카드/계좌 자동 판별
- **React 완벽 지원**: `useBankDetection()` 훅, `<BankDetectionInput />` 컴포넌트

### 💳 Card Detection
- KB국민카드 (4300, 9403-9405) → KB국민은행
- 신한카드 (4887, 5409-5410) → 신한은행
- 우리카드 (4364-4366) → 우리은행
- 하나카드 (4567-4568) → 하나은행
- 농협카드 (4514-4516) → 농협은행
- 카카오뱅크카드 (4772) → 카카오뱅크
- 카드전문사 구분 (삼성, 현대, 롯데, 씨티)

### 🏦 Bank Account Support
- KB국민은행 (prefix: 123, 456, 789)
- 신한은행 (prefix: 100, 110, 140)
- 우리은행 (prefix: 101, 102, 103)
- 하나은행 (prefix: 128, 129, 130)
- 농협은행 (prefix: 111, 112, 113)
- 카카오뱅크 (prefix: 3333)
- 토스뱅크 (prefix: 92)

### 🎯 Smart Detection
- **HIGH 신뢰도**: BIN 코드, PREFIX 정확 매칭
- **MEDIUM 신뢰도**: 길이 기반 추정
- **자동 타입 판별**: 카드/계좌 구분

### ⚛️ React Components
```tsx
// 새로운 통합 감지 컴포넌트
<BankDetectionInput
  onBankDetected={(code, name, confidence) => {}}
  onTypeDetected={(isCard, isAccount) => {}}
/>

// 강화된 카드 컴포넌트
<CardNumberInput
  onBankDetect={(code, name) => {}}
  onIssuerDetect={(issuer, scheme) => {}}
/>
```

### 🛠 Enhanced API
```typescript
// 통합 감지
detectBankUnified(input: string): UnifiedBankDetectionResult

// 카드 전용 은행 감지
detectBankFromCard(cardNumber: string): CardBankInfo

// 강화된 카드 정규화 (은행 정보 포함)
normalizeCard(input: string): CardInfo & { bankCode, bankName }
```

### 🏗 Technical Improvements
- **엄격한 TypeScript**: `strict` + `noUncheckedIndexedAccess`
- **포괄적 테스트**: 116+ 테스트, 98% 커버리지
- **CI/CD 자동화**: GitHub Actions 완전 설정
- **최적화**: 74.7KB 압축, 트리쉐이킹 지원

### 📚 Documentation
- **완전한 README**: 문제정의, 해결책, 실사용 예제
- **상세 API 가이드**: 모든 함수/타입/컴포넌트 문서화
- **개발 가이드**: 빠른 시작부터 고급 사용법까지

### 🔧 Breaking Changes
- `CardInfo` 인터페이스에 `bankCode`, `bankName` 필드 추가
- `BinInfo` 인터페이스에 `bankCode` 필드 추가
- React 컴포넌트 props 인터페이스 확장

### 📦 Package
- **번들 크기**: 74.7KB (압축)
- **지원 Node.js**: >=16.0.0
- **React 호환**: >=16.8.0
- **TypeScript**: 완전 지원

---

## [1.0.0] - 2024-11-15

### Initial Release
- 기본 카드번호 검증 (Luhn 알고리즘)
- 계좌번호 포맷팅 및 마스킹
- 사업자등록번호 검증
- 금액 정규화 (한국어 단위 지원)
- 기본 React 훅 및 컴포넌트
- TypeScript 지원