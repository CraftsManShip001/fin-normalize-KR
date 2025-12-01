import { renderHook, act } from '@testing-library/react';
import { useCardNumber } from '../../src/hooks/useCardNumber';

describe('useCardNumber', () => {
  it('should initialize with empty state', () => {
    const { result } = renderHook(() => useCardNumber());

    expect(result.current.value).toBe('');
    expect(result.current.isValid).toBe(false);
    expect(result.current.issuer).toBe('unknown');
    expect(result.current.scheme).toBe('unknown');
  });

  it('should update value and format automatically', () => {
    const { result } = renderHook(() => useCardNumber('', { autoFormat: true }));

    act(() => {
      result.current.setValue('4532015112830366');
    });

    expect(result.current.value).toBe('4532-0151-1283-0366');
    expect(result.current.scheme).toBe('visa');
  });

  it('should not format when autoFormat is false', () => {
    const { result } = renderHook(() => useCardNumber('', { autoFormat: false }));

    act(() => {
      result.current.setValue('4532015112830366');
    });

    expect(result.current.value).toBe('4532015112830366');
  });

  it('should detect KB card', () => {
    const { result } = renderHook(() => useCardNumber());

    act(() => {
      result.current.setValue('9403123456789012');
    });

    expect(result.current.issuer).toBe('kb');
    expect(result.current.scheme).toBe('bc');
  });

  it('should clear value', () => {
    const { result } = renderHook(() => useCardNumber('4532015112830366'));

    act(() => {
      result.current.clear();
    });

    expect(result.current.value).toBe('');
    expect(result.current.isValid).toBe(false);
  });
});