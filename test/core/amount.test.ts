import { normalizeAmount, parseAmount, detectCurrency, formatAmount } from '../../src/core/amount';

describe('Amount Module', () => {
  describe('parseAmount', () => {
    it('should parse basic numbers', () => {
      expect(parseAmount('15000')).toBe(15000);
      expect(parseAmount('15,000')).toBe(15000);
      expect(parseAmount('1,234,567')).toBe(1234567);
    });

    it('should parse Korean units', () => {
      expect(parseAmount('1만')).toBe(10000);
      expect(parseAmount('15만')).toBe(150000);
      expect(parseAmount('1억')).toBe(100000000);
      expect(parseAmount('5천')).toBe(5000);
    });

    it('should parse mixed formats', () => {
      expect(parseAmount('₩15,000')).toBe(15000);
      expect(parseAmount('15000원')).toBe(15000);
      expect(parseAmount('1만원')).toBe(10000);
    });

    it('should handle empty or invalid input', () => {
      expect(parseAmount('')).toBe(0);
      expect(parseAmount('abc')).toBe(0);
    });
  });

  describe('detectCurrency', () => {
    it('should detect currencies correctly', () => {
      expect(detectCurrency('₩15,000')).toBe('KRW');
      expect(detectCurrency('15000원')).toBe('KRW');
      expect(detectCurrency('$100')).toBe('USD');
      expect(detectCurrency('¥500')).toBe('JPY');
      expect(detectCurrency('€50')).toBe('EUR');
    });

    it('should default to KRW', () => {
      expect(detectCurrency('15000')).toBe('KRW');
    });
  });

  describe('formatAmount', () => {
    it('should format amounts with correct currency', () => {
      expect(formatAmount(15000, 'KRW')).toBe('₩15,000');
      expect(formatAmount(100, 'USD')).toBe('$100');
      expect(formatAmount(500, 'JPY')).toBe('¥500');
      expect(formatAmount(50, 'EUR')).toBe('€50');
    });
  });

  describe('normalizeAmount', () => {
    it('should normalize valid amounts', () => {
      const result = normalizeAmount('₩15,000');
      expect(result.isValid).toBe(true);
      expect(result.value).toBe(15000);
      expect(result.currency).toBe('KRW');
      expect(result.formatted).toBe('₩15,000');
    });

    it('should handle Korean unit amounts', () => {
      const result = normalizeAmount('1만원');
      expect(result.isValid).toBe(true);
      expect(result.value).toBe(10000);
      expect(result.formatted).toBe('₩10,000');
    });

    it('should handle invalid amounts', () => {
      const result = normalizeAmount('abc');
      expect(result.isValid).toBe(false);
      expect(result.value).toBe(0);
    });
  });
});