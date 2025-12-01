import { useState, useCallback, useMemo } from 'react';
import { normalizeAccount, AccountInfo } from '../core/account';

export interface UseAccountNumberOptions {
  autoFormat?: boolean;
  validateOnChange?: boolean;
}

export interface UseAccountNumberResult {
  value: string;
  setValue: (value: string) => void;
  accountInfo: AccountInfo;
  isValid: boolean;
  bank: string;
  bankName: string;
  formatted: string;
  masked: string;
  clear: () => void;
}

// 계좌번호 입력을 위한 React Hook
export function useAccountNumber(
  initialValue: string = '',
  options: UseAccountNumberOptions = {}
): UseAccountNumberResult {
  const { autoFormat = true, validateOnChange: _validateOnChange = true } = options;

  const [value, setValueState] = useState(initialValue);

  const accountInfo = useMemo(() => {
    if (!value.trim()) {
      return {
        isValid: false,
        bank: 'unknown' as const,
        bankName: '알 수 없는 은행',
        formatted: '',
        masked: '',
        digits: '',
      };
    }
    return normalizeAccount(value);
  }, [value]);

  const setValue = useCallback((newValue: string) => {
    if (autoFormat) {
      const info = normalizeAccount(newValue);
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
    accountInfo,
    isValid: accountInfo.isValid,
    bank: accountInfo.bank,
    bankName: accountInfo.bankName,
    formatted: accountInfo.formatted,
    masked: accountInfo.masked,
    clear,
  };
}