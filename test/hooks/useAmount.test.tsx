import { renderHook, act } from '@testing-library/react';
import { useAmount } from '../../src/hooks/useAmount';

describe('useAmount', () => {
  it('should initialize with empty state', () => {
    const { result } = renderHook(() => useAmount());

    expect(result.current.value).toBe('');
    expect(result.current.isValid).toBe(false);
    expect(result.current.numericValue).toBe(0);
    expect(result.current.currency).toBe('KRW');
  });

  it('should update value and format automatically', () => {
    const { result } = renderHook(() => useAmount('', { autoFormat: true }));

    act(() => {
      result.current.setValue('15000');
    });

    expect(result.current.formatted).toBe('₩15,000');
    expect(result.current.numericValue).toBe(15000);
    expect(result.current.isValid).toBe(true);
  });

  it('should handle Korean units', () => {
    const { result } = renderHook(() => useAmount());

    act(() => {
      result.current.setValue('1만원');
    });

    expect(result.current.numericValue).toBe(10000);
    expect(result.current.isValid).toBe(true);
  });

  it('should handle USD currency', () => {
    const { result } = renderHook(() => useAmount('', { currency: 'USD' }));

    act(() => {
      result.current.setValue('$100');
    });

    expect(result.current.currency).toBe('USD');
    expect(result.current.numericValue).toBe(100);
  });

  it('should clear value', () => {
    const { result } = renderHook(() => useAmount('15000'));

    act(() => {
      result.current.clear();
    });

    expect(result.current.value).toBe('');
    expect(result.current.numericValue).toBe(0);
  });
});