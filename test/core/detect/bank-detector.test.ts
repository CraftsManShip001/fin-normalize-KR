import {
  detectBankUnified,
  detectBankFromAccount,
  UnifiedBankDetectionResult
} from '../../../src/core/detect/bank-detector';

describe('Bank Detection System', () => {
  describe('detectBankUnified', () => {
    describe('카드번호 감지', () => {
      it('KB국민카드 Visa를 정확히 감지해야 함', () => {
        const result = detectBankUnified('4300-1234-5678-9012');

        expect(result.bankCode).toBe('kb');
        expect(result.bankName).toBe('KB국민은행');
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('card_bin');
        expect(result.additionalInfo?.cardIssuer).toBe('kb');
        expect(result.additionalInfo?.cardScheme).toBe('visa');
      });

      it('신한카드 Mastercard를 정확히 감지해야 함', () => {
        const result = detectBankUnified('5409123456789012');

        expect(result.bankCode).toBe('shinhan');
        expect(result.bankName).toBe('신한은행');
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('card_bin');
        expect(result.additionalInfo?.cardIssuer).toBe('shinhan');
        expect(result.additionalInfo?.cardScheme).toBe('mastercard');
      });

      it('카카오뱅크 카드를 정확히 감지해야 함', () => {
        const result = detectBankUnified('4772-1234-5678-9012');

        expect(result.bankCode).toBe('kakao');
        expect(result.bankName).toBe('카카오뱅크');
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('card_bin');
      });

      it('삼성카드(카드전문사)는 은행 정보가 null이어야 함', () => {
        const result = detectBankUnified('4131-1234-5678-9012');

        expect(result.bankCode).toBeNull();
        expect(result.bankName).toBeNull();
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('card_bin');
        expect(result.additionalInfo?.cardIssuer).toBe('samsung');
        expect(result.additionalInfo?.cardScheme).toBe('visa');
      });

      it('하이픈이 없는 카드번호도 처리해야 함', () => {
        const result = detectBankUnified('9403123456789012');

        expect(result.bankCode).toBe('kb');
        expect(result.bankName).toBe('KB국민은행');
        expect(result.source).toBe('card_bin');
      });
    });

    describe('계좌번호 감지', () => {
      it('KB국민은행 계좌를 prefix로 감지해야 함', () => {
        const result = detectBankUnified('123-456-789012');

        expect(result.bankCode).toBe('kb');
        expect(result.bankName).toBe('KB국민은행');
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('account_prefix');
        expect(result.additionalInfo?.accountLength).toBe(12);
      });

      it('하나은행 계좌를 prefix로 감지해야 함', () => {
        const result = detectBankUnified('128-1234-567890');

        expect(result.bankCode).toBe('hana');
        expect(result.bankName).toBe('하나은행');
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('account_prefix');
      });

      it('카카오뱅크 계좌를 prefix로 감지해야 함', () => {
        const result = detectBankUnified('3333-12-3456789');

        expect(result.bankCode).toBe('kakao');
        expect(result.bankName).toBe('카카오뱅크');
        expect(result.confidence).toBe('high');
        expect(result.source).toBe('account_prefix');
      });

      it('하이픈이 없는 계좌번호도 처리해야 함', () => {
        const result = detectBankUnified('12345678901234');

        expect(result.bankCode).toBe('kb');
        expect(result.bankName).toBe('KB국민은행');
        expect(result.source).toBe('account_prefix');
      });

      it('prefix 매칭이 안되면 길이 기반으로 추정해야 함', () => {
        const result = detectBankUnified('99912345678901');

        // 길이 기반이므로 신뢰도가 medium
        expect(result.confidence).toBe('medium');
        expect(result.source).toBe('account_length');
        expect(result.bankCode).not.toBeNull();
      });
    });

    describe('엣지 케이스', () => {
      it('짧은 입력은 감지하지 않아야 함', () => {
        const result = detectBankUnified('123456');

        expect(result.bankCode).toBeNull();
        expect(result.bankName).toBeNull();
        expect(result.confidence).toBe('low');
        expect(result.source).toBe('unknown');
      });

      it('너무 긴 입력은 감지하지 않아야 함', () => {
        const result = detectBankUnified('12345678901234567890123');

        expect(result.bankCode).toBeNull();
        expect(result.bankName).toBeNull();
        expect(result.confidence).toBe('low');
        expect(result.source).toBe('unknown');
      });

      it('빈 문자열 처리', () => {
        const result = detectBankUnified('');

        expect(result.bankCode).toBeNull();
        expect(result.bankName).toBeNull();
        expect(result.confidence).toBe('low');
        expect(result.source).toBe('unknown');
      });

      it('숫자가 아닌 문자만 있는 경우', () => {
        const result = detectBankUnified('abcdefg');

        expect(result.bankCode).toBeNull();
        expect(result.bankName).toBeNull();
        expect(result.confidence).toBe('low');
        expect(result.source).toBe('unknown');
      });

      it('공백과 특수문자가 포함된 입력 처리', () => {
        const result = detectBankUnified('  4300-1234-5678-9012  ');

        expect(result.bankCode).toBe('kb');
        expect(result.bankName).toBe('KB국민은행');
        expect(result.source).toBe('card_bin');
      });
    });

    describe('타입 판별', () => {
      it('15자리는 카드로 인식해야 함', () => {
        const result = detectBankUnified('379112345678901'); // AMEX 패턴

        // 길이가 15자리이므로 카드로 인식
        // 하지만 매칭되는 BIN이 없으면 unknown
        expect(result.source).toMatch(/card_bin|unknown/);
      });

      it('13자리는 카드 또는 계좌 모두 가능', () => {
        // 카드로 매칭되는 13자리
        const cardResult = detectBankUnified('4300123456789');
        expect(cardResult.source).toBe('card_bin');

        // 계좌로 매칭되는 13자리
        const accountResult = detectBankUnified('3333123456789');
        expect(accountResult.source).toBe('account_prefix');
      });

      it('11자리는 계좌로 인식해야 함', () => {
        const result = detectBankUnified('12312345678');

        expect(result.source).toMatch(/account_prefix|account_length/);
      });
    });
  });

  describe('detectBankFromAccount (레거시 호환)', () => {
    it('기존 detectBank 함수와 동일하게 작동해야 함', () => {
      const result = detectBankFromAccount('123-456-789012');

      expect(result.code).toBe('kb');
      expect(result.name).toBe('KB국민은행');
      expect(Array.isArray(result.accountLengths)).toBe(true);
    });

    it.skip('알 수 없는 은행인 경우 unknown을 반환해야 함', () => {
      const result = detectBankFromAccount('999999999999');

      expect(result.code).toBe('unknown');
      expect(result.name).toBe('알 수 없는 은행');
    });
  });

  describe('성능 테스트', () => {
    it('대량의 요청을 빠르게 처리해야 함', () => {
      const testInputs = [
        '4300123456789012',
        '5409123456789012',
        '123456789012',
        '128123456789',
        '4131123456789012'
      ];

      const start = performance.now();

      for (let i = 0; i < 1000; i++) {
        const input = testInputs[i % testInputs.length];
        detectBankUnified(input);
      }

      const end = performance.now();
      const duration = end - start;

      // 1000회 실행이 100ms 이내에 완료되어야 함
      expect(duration).toBeLessThan(100);
    });
  });

  describe('실제 사용 시나리오', () => {
    it('결제 폼에서 카드 입력 시나리오', () => {
      const userInputs = [
        '4300 1234 5678 9012',  // 공백 포함
        '4300-1234-5678-9012',  // 하이픈 포함
        '43001234567890'        // 숫자만 (오타로 한자리 부족)
      ];

      userInputs.forEach(input => {
        const result = detectBankUnified(input);

        if (input.replace(/\D/g, '').length >= 13) {
          // 13자리 이상이면 감지 결과가 있어야 함
          expect(result.confidence).not.toBe('low');
        }
      });
    });

    it('송금 폼에서 계좌번호 입력 시나리오', () => {
      const accountInputs = [
        '123-456-789012',
        '128 1234 567890',
        '3333123456789'
      ];

      accountInputs.forEach(input => {
        const result = detectBankUnified(input);

        expect(result.bankCode).not.toBeNull();
        expect(result.bankName).not.toBeNull();
        expect(['account_prefix', 'account_length']).toContain(result.source);
      });
    });
  });
});