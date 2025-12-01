import { useState, useCallback, useMemo } from 'react';
import { normalizeCard, CardInfo } from '../core/card';

export interface UseCardNumberOptions {
  autoFormat?: boolean;
  validateOnChange?: boolean;
}

export interface UseCardNumberResult {
  value: string;
  setValue: (value: string) => void;
  cardInfo: CardInfo;
  isValid: boolean;
  issuer: string;
  scheme: string;
  formatted: string;
  masked: string;
  bankCode: string | null;
  bankName: string | null;
  clear: () => void;
}

// 카드번호 입력을 위한 React Hook
export function useCardNumber(
  initialValue: string = '',
  options: UseCardNumberOptions = {}
): UseCardNumberResult {
  const { autoFormat = true, validateOnChange: _validateOnChange = true } = options;

  const [value, setValueState] = useState(initialValue);

  const cardInfo = useMemo(() => {
    if (!value.trim()) {
      return {
        isValid: false,
        scheme: 'unknown' as const,
        issuer: 'unknown' as const,
        formatted: '',
        masked: '',
        digits: '',
        bankCode: null,
        bankName: null,
      };
    }
    return normalizeCard(value);
  }, [value]);

  const setValue = useCallback((newValue: string) => {
    if (autoFormat) {
      const info = normalizeCard(newValue);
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
    cardInfo,
    isValid: cardInfo.isValid,
    issuer: cardInfo.issuer,
    scheme: cardInfo.scheme,
    formatted: cardInfo.formatted,
    masked: cardInfo.masked,
    bankCode: cardInfo.bankCode || null,
    bankName: cardInfo.bankName || null,
    clear,
  };
}