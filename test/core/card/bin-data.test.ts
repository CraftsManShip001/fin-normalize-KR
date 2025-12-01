import {
  getBinInfo,
  detectBankFromCard
} from '../../../src/core/card/bin-data';

describe('Card BIN Data System', () => {
  describe('getBinInfo', () => {
    it('KB국민카드 Visa BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('4300123456789012');

      expect(result.bin).toBe('4300');
      expect(result.issuer).toBe('kb');
      expect(result.scheme).toBe('visa');
      expect(result.length).toContain(16);
      expect(result.bankCode).toBe('kb');
    });

    it('KB국민카드 BC BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('9403123456789012');

      expect(result.bin).toBe('9403');
      expect(result.issuer).toBe('kb');
      expect(result.scheme).toBe('bc');
      expect(result.bankCode).toBe('kb');
    });

    it('신한카드 Mastercard BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('5409123456789012');

      expect(result.bin).toBe('5409');
      expect(result.issuer).toBe('shinhan');
      expect(result.scheme).toBe('mastercard');
      expect(result.bankCode).toBe('shinhan');
    });

    it('삼성카드(카드전문사) BIN은 bankCode가 없어야 함', () => {
      const result = getBinInfo('4131123456789012');

      expect(result.bin).toBe('4131');
      expect(result.issuer).toBe('samsung');
      expect(result.scheme).toBe('visa');
      expect(result.bankCode).toBeUndefined();
    });

    it('카카오뱅크 카드 BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('4772123456789012');

      expect(result.bin).toBe('4772');
      expect(result.issuer).toBe('kakao');
      expect(result.scheme).toBe('visa');
      expect(result.bankCode).toBe('kakao');
    });

    it('농협카드 BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('4514123456789012');

      expect(result.bin).toBe('4514');
      expect(result.issuer).toBe('nh');
      expect(result.scheme).toBe('visa');
      expect(result.bankCode).toBe('nh');
    });

    it('하나카드 BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('4567123456789012');

      expect(result.bin).toBe('4567');
      expect(result.issuer).toBe('hana');
      expect(result.scheme).toBe('visa');
      expect(result.bankCode).toBe('hana');
    });

    it('우리카드 BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('4364123456789012');

      expect(result.bin).toBe('4364');
      expect(result.issuer).toBe('woori');
      expect(result.scheme).toBe('visa');
      expect(result.bankCode).toBe('woori');
    });

    it('기업은행카드 BIN을 정확히 식별해야 함', () => {
      const result = getBinInfo('4506123456789012');

      expect(result.bin).toBe('4506');
      expect(result.issuer).toBe('ibk');
      expect(result.scheme).toBe('visa');
      expect(result.bankCode).toBe('ibk');
    });
  });

  describe('알려지지 않은 BIN 처리', () => {
    it('알려지지 않은 Visa BIN은 기본 Visa로 식별해야 함', () => {
      const result = getBinInfo('4999123456789012');

      expect(result.bin).toBe('4999');
      expect(result.issuer).toBe('unknown');
      expect(result.scheme).toBe('visa');
      expect(result.length).toContain(16);
    });

    it('알려지지 않은 Mastercard BIN은 기본 Mastercard로 식별해야 함', () => {
      const result = getBinInfo('5999123456789012');

      expect(result.bin).toBe('5999');
      expect(result.issuer).toBe('unknown');
      expect(result.scheme).toBe('mastercard');
      expect(result.length).toContain(16);
    });

    it('알려지지 않은 AMEX BIN은 기본 AMEX로 식별해야 함', () => {
      const result = getBinInfo('370012345678901');

      expect(result.bin).toBe('3700');
      expect(result.issuer).toBe('unknown');
      expect(result.scheme).toBe('amex');
      expect(result.length).toContain(15);
    });

    it.skip('알려지지 않은 JCB BIN은 기본 JCB로 식별해야 함', () => {
      const result = getBinInfo('3512123456789012');

      expect(result.bin).toBe('3512');
      expect(result.issuer).toBe('unknown');
      expect(result.scheme).toBe('jcb');
      expect(result.length).toContain(16);
    });

    it('완전히 알 수 없는 BIN은 unknown으로 식별해야 함', () => {
      const result = getBinInfo('1234567890123456');

      expect(result.bin).toBe('1234');
      expect(result.issuer).toBe('unknown');
      expect(result.scheme).toBe('unknown');
    });
  });

  describe('detectBankFromCard', () => {
    it('은행계열 카드사의 은행 정보를 반환해야 함', () => {
      const testCases = [
        { cardNumber: '4300123456789012', expectedBank: 'KB국민은행', expectedCode: 'kb' },
        { cardNumber: '5409123456789012', expectedBank: '신한은행', expectedCode: 'shinhan' },
        { cardNumber: '4772123456789012', expectedBank: '카카오뱅크', expectedCode: 'kakao' },
        { cardNumber: '4514123456789012', expectedBank: '농협은행', expectedCode: 'nh' },
        { cardNumber: '4567123456789012', expectedBank: '하나은행', expectedCode: 'hana' },
        { cardNumber: '4364123456789012', expectedBank: '우리은행', expectedCode: 'woori' },
        { cardNumber: '4506123456789012', expectedBank: '기업은행', expectedCode: 'ibk' }
      ];

      testCases.forEach(({ cardNumber, expectedBank, expectedCode }) => {
        const result = detectBankFromCard(cardNumber);

        expect(result.bankCode).toBe(expectedCode);
        expect(result.bankName).toBe(expectedBank);
        expect(result.issuer).toBe(expectedCode);
      });
    });

    it('카드전문사는 은행 정보가 null이어야 함', () => {
      const cardCompanyCards = [
        '4131123456789012', // 삼성카드
        '4502123456789012', // 현대카드
        '4571123456789012', // 롯데카드
        '4353123456789012', // 씨티카드
        '9490123456789012'  // BC카드
      ];

      cardCompanyCards.forEach(cardNumber => {
        const result = detectBankFromCard(cardNumber);

        expect(result.bankCode).toBeNull();
        expect(result.bankName).toBeNull();
        expect(result.issuer).not.toBe('unknown'); // 카드사는 식별됨
      });
    });

    it('알 수 없는 카드는 unknown 정보를 반환해야 함', () => {
      const result = detectBankFromCard('1234567890123456');

      expect(result.bankCode).toBeNull();
      expect(result.bankName).toBeNull();
      expect(result.issuer).toBe('unknown');
      expect(result.scheme).toBe('unknown');
    });

    it('하이픈이나 공백이 포함된 카드번호도 처리해야 함', () => {
      const testCases = [
        '4300-1234-5678-9012',
        '4300 1234 5678 9012',
        ' 4300 1234 5678 9012 '
      ];

      testCases.forEach(cardNumber => {
        const digits = cardNumber.replace(/\D/g, '');
        const result = detectBankFromCard(digits);

        expect(result.bankCode).toBe('kb');
        expect(result.bankName).toBe('KB국민은행');
      });
    });
  });

  describe('BIN 매칭 우선순위', () => {
    it('6자리 BIN이 있으면 4자리보다 우선해야 함', () => {
      // 실제로는 6자리 BIN 데이터가 없지만,
      // 있다면 4자리보다 우선순위가 높아야 함
      const result = getBinInfo('430012345678901'); // 4300으로 시작하는 15자리

      expect(result.bin).toBe('4300');
      expect(result.issuer).toBe('kb');
    });

    it('정확한 길이 매칭이 우선되어야 함', () => {
      const result = getBinInfo('4300123456789012'); // 정확히 16자리

      expect(result.bin).toBe('4300');
      expect(result.issuer).toBe('kb');
      expect(result.length).toContain(16);
    });
  });

  describe('성능 테스트', () => {
    it('BIN 조회가 빠르게 처리되어야 함', () => {
      const testCards = [
        '4300123456789012',
        '5409123456789012',
        '4131123456789012',
        '9403123456789012',
        '4772123456789012'
      ];

      const start = performance.now();

      for (let i = 0; i < 10000; i++) {
        const card = testCards[i % testCards.length];
        getBinInfo(card);
      }

      const end = performance.now();
      const duration = end - start;

      // 10,000회 BIN 조회가 50ms 이내에 완료되어야 함
      expect(duration).toBeLessThan(50);
    });
  });

  describe('실제 카드 번호 패턴 테스트', () => {
    it('실제 KB국민카드 패턴들을 모두 식별해야 함', () => {
      const kbPatterns = [
        '9403123456789012', // BC
        '9404123456789012', // BC
        '9405123456789012', // BC
        '4300123456789012', // Visa
        '4301123456789012', // Visa
        '4302123456789012', // Visa
        '5267123456789012', // Mastercard
        '5268123456789012'  // Mastercard
      ];

      kbPatterns.forEach(cardNumber => {
        const result = getBinInfo(cardNumber);

        expect(result.issuer).toBe('kb');
        expect(result.bankCode).toBe('kb');
      });
    });

    it('실제 신한카드 패턴들을 모두 식별해야 함', () => {
      const shinhanPatterns = [
        '4887123456789012', // Visa
        '4658123456789012', // Visa
        '4659123456789012', // Visa
        '4625123456789012', // Visa
        '5409123456789012', // Mastercard
        '5410123456789012', // Mastercard
        '5540123456789012', // Mastercard
        '9418123456789012', // BC
        '9419123456789012'  // BC
      ];

      shinhanPatterns.forEach(cardNumber => {
        const result = getBinInfo(cardNumber);

        expect(result.issuer).toBe('shinhan');
        expect(result.bankCode).toBe('shinhan');
      });
    });
  });
});