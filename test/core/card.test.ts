import { normalizeCard, validateLuhn, formatCardNumber, maskCardNumber } from '../../src/core/card';

describe('Card Module', () => {
  describe('validateLuhn', () => {
    it('should validate correct Luhn numbers', () => {
      expect(validateLuhn('4532015112830366')).toBe(true);
      expect(validateLuhn('5555555555554444')).toBe(true);
    });

    it('should reject incorrect Luhn numbers', () => {
      expect(validateLuhn('4532015112830367')).toBe(false);
      expect(validateLuhn('1234567890123456')).toBe(false);
    });

    it('should reject non-numeric strings', () => {
      expect(validateLuhn('abcd-efgh-ijkl-mnop')).toBe(false);
      expect(validateLuhn('')).toBe(false);
    });
  });

  describe('formatCardNumber', () => {
    it('should format card numbers correctly', () => {
      expect(formatCardNumber('1234567890123456')).toBe('1234-5678-9012-3456');
      expect(formatCardNumber('1234')).toBe('1234');
      expect(formatCardNumber('12345678')).toBe('1234-5678');
      expect(formatCardNumber('123456789012')).toBe('1234-5678-9012');
    });

    it('should handle non-numeric characters', () => {
      expect(formatCardNumber('1234-5678-9012-3456')).toBe('1234-5678-9012-3456');
      expect(formatCardNumber('1234 5678 9012 3456')).toBe('1234-5678-9012-3456');
    });
  });

  describe('maskCardNumber', () => {
    it('should mask card numbers correctly', () => {
      expect(maskCardNumber('1234567890123456')).toBe('1234-****-****-3456');
      expect(maskCardNumber('123456789012345')).toBe('1234-******-12345');
    });

    it('should handle short numbers', () => {
      expect(maskCardNumber('1234567')).toBe('*******');
    });
  });

  describe('normalizeCard', () => {
    it('should normalize KB card correctly', () => {
      const result = normalizeCard('9403-1234-5678-9012');
      expect(result.issuer).toBe('kb');
      expect(result.scheme).toBe('bc');
      expect(result.formatted).toBe('9403-1234-5678-9012');
      expect(result.digits).toBe('9403123456789012');
    });

    it('should detect VISA cards', () => {
      const result = normalizeCard('4532015112830366');
      expect(result.scheme).toBe('visa');
      expect(result.isValid).toBe(true);
    });

    it('should detect MasterCard cards', () => {
      const result = normalizeCard('5555555555554444');
      expect(result.scheme).toBe('mastercard');
      expect(result.isValid).toBe(true);
    });
  });
});