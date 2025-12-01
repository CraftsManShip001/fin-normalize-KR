import { normalizeAccount, formatAccountNumber, maskAccountNumber, validateAccountLength } from '../../src/core/account';

describe('Account Module', () => {
  describe('validateAccountLength', () => {
    it('should validate correct account lengths', () => {
      expect(validateAccountLength('12345678901')).toBe(true); // 11자리
      expect(validateAccountLength('123456789012')).toBe(true); // 12자리
      expect(validateAccountLength('1234567890123')).toBe(true); // 13자리
      expect(validateAccountLength('12345678901234')).toBe(true); // 14자리
    });

    it('should reject incorrect account lengths', () => {
      expect(validateAccountLength('123456789')).toBe(false); // 9자리
      expect(validateAccountLength('123456789012345')).toBe(false); // 15자리
    });
  });

  describe('formatAccountNumber', () => {
    it('should format account numbers correctly', () => {
      expect(formatAccountNumber('12345678901234')).toBe('123-456789-01234');
      expect(formatAccountNumber('123456789012')).toBe('123-456789-012');
      expect(formatAccountNumber('123')).toBe('123');
      expect(formatAccountNumber('123456789')).toBe('123-456789');
    });

    it('should handle non-numeric characters', () => {
      expect(formatAccountNumber('123-456789-01234')).toBe('123-456789-01234');
      expect(formatAccountNumber('123 456789 01234')).toBe('123-456789-01234');
    });
  });

  describe('maskAccountNumber', () => {
    it('should mask account numbers correctly', () => {
      expect(maskAccountNumber('12345678901234')).toBe('123-*********-234');
      expect(maskAccountNumber('123456789012')).toBe('123-******-012');
    });

    it('should handle short numbers', () => {
      expect(maskAccountNumber('12345')).toBe('*****');
    });
  });

  describe('normalizeAccount', () => {
    it('should normalize valid account numbers', () => {
      const result = normalizeAccount('123-456789-01234');
      expect(result.formatted).toBe('123-456789-01234');
      expect(result.digits).toBe('12345678901234');
      expect(result.masked).toBe('123-*********-234');
    });

    it('should handle long account numbers', () => {
      const result = normalizeAccount('12345678901234'); // 14자리 계좌번호
      // 일반적인 계좌번호 처리 확인
      expect(result.formatted).toBe('123-456789-01234');
      // 새로운 스코어링 시스템에서는 은행 패턴에 맞지 않으면 무효
      expect(result.isValid).toBe(false); // 패턴 매칭 실패
      expect(result.confidence).toBe(0); // 신뢰도 0
    });
  });
});