import { useState, useCallback, useMemo } from 'react';
import { normalizeAmount, AmountInfo } from '../core/amount';

export interface UseAmountOptions {
  autoFormat?: boolean;
  currency?: string;
  validateOnChange?: boolean;
}

export interface UseAmountResult {
  value: string;
  setValue: (value: string) => void;
  amountInfo: AmountInfo;
  isValid: boolean;
  numericValue: number;
  formatted: string;
  currency: string;
  clear: () => void;
}

// 금액 입력을 위한 React Hook
export function useAmount(
  initialValue: string = '',
  options: UseAmountOptions = {}
): UseAmountResult {
  const { autoFormat = true, currency = 'KRW', validateOnChange: _validateOnChange = true } = options;

  const [value, setValueState] = useState(initialValue);

  const amountInfo = useMemo(() => {
    if (!value.trim()) {
      return {
        isValid: false,
        value: 0,
        formatted: '₩0',
        currency: currency,
      };
    }
    return normalizeAmount(value);
  }, [value, currency]);

  const setValue = useCallback((newValue: string) => {
    if (autoFormat && newValue.trim()) {
      const info = normalizeAmount(newValue);
      setValueState(info.formatted);
    } else {
      setValueState(newValue);
    }
  }, [autoFormat]);

  const clear = useCallback(() => {
    setValueState('');
  }, []);

  return {
    value,
    setValue,
    amountInfo,
    isValid: amountInfo.isValid,
    numericValue: amountInfo.value,
    formatted: amountInfo.formatted,
    currency: amountInfo.currency,
    clear,
  };
}