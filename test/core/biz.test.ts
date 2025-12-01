import { normalizeBizNumber, validateBizNumber, formatBizNumber, maskBizNumber } from '../../src/core/biz';

describe('BizNumber Module', () => {
  describe('validateBizNumber', () => {
    it('should validate correct business numbers', () => {
      expect(validateBizNumber('1234567890')).toBe(true);
      expect(validateBizNumber('2208804567')).toBe(true);
    });

    it('should reject incorrect business numbers', () => {
      expect(validateBizNumber('1111111111')).toBe(false); // 모두 같은 숫자
      expect(validateBizNumber('123456789')).toBe(false);  // 9자리
    });

    it('should reject invalid formats', () => {
      expect(validateBizNumber('12345678')).toBe(false); // 8자리
      expect(validateBizNumber('123456789012')).toBe(false); // 12자리
      expect(validateBizNumber('abcdefghij')).toBe(false); // 알파벳
    });
  });

  describe('formatBizNumber', () => {
    it('should format business numbers correctly', () => {
      expect(formatBizNumber('1101190333')).toBe('110-11-90333');
      expect(formatBizNumber('220814271')).toBe('220-81-4271');
      expect(formatBizNumber('110')).toBe('110');
      expect(formatBizNumber('11011')).toBe('110-11');
    });

    it('should handle non-numeric characters', () => {
      expect(formatBizNumber('110-11-90333')).toBe('110-11-90333');
      expect(formatBizNumber('110 11 90333')).toBe('110-11-90333');
    });
  });

  describe('maskBizNumber', () => {
    it('should mask business numbers correctly', () => {
      expect(maskBizNumber('1101190333')).toBe('110-11-***33');
    });

    it('should handle incorrect lengths', () => {
      expect(maskBizNumber('12345678')).toBe('********');
    });
  });

  describe('normalizeBizNumber', () => {
    it('should normalize valid business numbers', () => {
      const result = normalizeBizNumber('123-45-67890');
      expect(result.isValid).toBe(true);
      expect(result.formatted).toBe('123-45-67890');
      expect(result.digits).toBe('1234567890');
      expect(result.masked).toBe('123-45-***90');
    });

    it('should handle invalid business numbers', () => {
      const result = normalizeBizNumber('111-11-11111');
      expect(result.isValid).toBe(false);
      expect(result.formatted).toBe('111-11-11111');
      expect(result.digits).toBe('1111111111');
    });
  });
});