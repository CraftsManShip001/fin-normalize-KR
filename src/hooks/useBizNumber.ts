import { useState, useCallback, useMemo } from 'react';
import { normalizeBizNumber, BizNumberInfo } from '../core/biz';

export interface UseBizNumberOptions {
  autoFormat?: boolean;
  validateOnChange?: boolean;
}

export interface UseBizNumberResult {
  value: string;
  setValue: (value: string) => void;
  bizInfo: BizNumberInfo;
  isValid: boolean;
  formatted: string;
  masked: string;
  clear: () => void;
}

// 사업자등록번호 입력을 위한 React Hook
export function useBizNumber(
  initialValue: string = '',
  options: UseBizNumberOptions = {}
): UseBizNumberResult {
  const { autoFormat = true, validateOnChange: _validateOnChange = true } = options;

  const [value, setValueState] = useState(initialValue);

  const bizInfo = useMemo(() => {
    if (!value.trim()) {
      return {
        isValid: false,
        formatted: '',
        masked: '',
        digits: '',
      };
    }
    return normalizeBizNumber(value);
  }, [value]);

  const setValue = useCallback((newValue: string) => {
    if (autoFormat) {
      const info = normalizeBizNumber(newValue);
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
    bizInfo,
    isValid: bizInfo.isValid,
    formatted: bizInfo.formatted,
    masked: bizInfo.masked,
    clear,
  };
}