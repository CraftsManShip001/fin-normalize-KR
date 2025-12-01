import { detectFinancialData, detectSpecificType } from '../../src/core/detect';

describe('Detect Module', () => {
  describe('detectFinancialData', () => {
    it('should detect card numbers', () => {
      const result = detectFinancialData('내 카드번호는 4532-0151-1283-0366 입니다.');
      expect(result.detected).toHaveLength(1);
      expect(result.detected[0].type).toBe('card');
      expect(result.detected[0].value).toBe('4532-0151-1283-0366');
    });

    it('should detect account numbers', () => {
      const result = detectFinancialData('계좌번호: 123-456789-01234');
      expect(result.detected).toHaveLength(1);
      expect(result.detected[0].type).toBe('account');
      expect(result.detected[0].value).toBe('123-456789-01234');
    });

    it('should detect business numbers', () => {
      const result = detectFinancialData('사업자등록번호: 220-88-04567');
      expect(result.detected).toHaveLength(1);
      expect(result.detected[0].type).toBe('biz');
      expect(result.detected[0].value).toBe('220-88-04567');
    });

    it('should detect amounts', () => {
      const result = detectFinancialData('가격은 ₩15,000 입니다.');
      expect(result.detected).toHaveLength(1);
      expect(result.detected[0].type).toBe('amount');
      expect(result.detected[0].value).toBe('₩15,000');
    });

    it('should detect multiple types', () => {
      const text = '카드: 4532-0151-1283-0366, 계좌: 123-456789-01234, 금액: ₩15,000';
      const result = detectFinancialData(text);
      expect(result.detected.length).toBeGreaterThanOrEqual(3);
      expect(result.detected.map(d => d.type)).toContain('card');
      expect(result.detected.map(d => d.type)).toContain('account');
      expect(result.detected.map(d => d.type)).toContain('amount');
    });

    it('should handle empty input', () => {
      const result = detectFinancialData('');
      expect(result.detected).toHaveLength(0);
    });
  });

  describe('detectSpecificType', () => {
    it('should detect only specified type', () => {
      const text = '카드: 4532-0151-1283-0366, 계좌: 123-456789-01234';
      const cardResult = detectSpecificType(text, 'card');
      const accountResult = detectSpecificType(text, 'account');

      expect(cardResult).toHaveLength(1);
      expect(cardResult[0].type).toBe('card');

      expect(accountResult).toHaveLength(1);
      expect(accountResult[0].type).toBe('account');
    });
  });
});