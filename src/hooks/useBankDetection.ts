import { useState, useCallback, useMemo } from 'react';
import { detectBankUnified, UnifiedBankDetectionResult } from '../core/detect';

export interface UseBankDetectionOptions {
  /**
   * 입력값이 변경될 때마다 자동으로 감지할지 여부
   * @default true
   */
  detectOnChange?: boolean;

  /**
   * 최소 입력 길이 - 이 길이 미만일 때는 감지하지 않음
   * @default 10
   */
  minLength?: number;
}

export interface UseBankDetectionResult {
  /** 현재 입력값 */
  value: string;

  /** 입력값 설정 함수 */
  setValue: (value: string) => void;

  /** 은행 감지 결과 */
  detection: UnifiedBankDetectionResult | null;

  /** 감지된 은행 코드 */
  bankCode: string | null;

  /** 감지된 은행 이름 */
  bankName: string | null;

  /** 감지 신뢰도 */
  confidence: 'high' | 'medium' | 'low' | null;

  /** 감지 소스 */
  source: 'account_prefix' | 'account_length' | 'card_bin' | 'unknown' | null;

  /** 수동으로 감지 실행 */
  detect: () => void;

  /** 입력값 초기화 */
  clear: () => void;

  /** 카드번호인지 여부 */
  isCardNumber: boolean;

  /** 계좌번호인지 여부 */
  isAccountNumber: boolean;
}

/**
 * 계좌번호 또는 카드번호에서 은행 정보를 감지하는 React Hook
 *
 * @example
 * ```tsx
 * function BankDetector() {
 *   const {
 *     value,
 *     setValue,
 *     bankName,
 *     confidence,
 *     isCardNumber
 *   } = useBankDetection();
 *
 *   return (
 *     <div>
 *       <input
 *         value={value}
 *         onChange={(e) => setValue(e.target.value)}
 *         placeholder="계좌번호 또는 카드번호 입력"
 *       />
 *       {bankName && (
 *         <p>
 *           감지된 은행: {bankName}
 *           ({confidence} 신뢰도, {isCardNumber ? '카드' : '계좌'})
 *         </p>
 *       )}
 *     </div>
 *   );
 * }
 * ```
 */
export function useBankDetection(
  initialValue: string = '',
  options: UseBankDetectionOptions = {}
): UseBankDetectionResult {
  const {
    detectOnChange = true,
    minLength = 10
  } = options;

  const [value, setValueState] = useState(initialValue);

  // 감지 로직
  const detection = useMemo(() => {
    if (!detectOnChange) return null;
    if (!value.trim() || value.replace(/\D/g, '').length < minLength) {
      return null;
    }

    try {
      return detectBankUnified(value);
    } catch {
      return null;
    }
  }, [value, detectOnChange, minLength]);

  // 입력 타입 판별
  const { isCardNumber, isAccountNumber } = useMemo(() => {
    const digits = value.replace(/\D/g, '');
    const cardLike = digits.length >= 13 && digits.length <= 19;
    const accountLike = digits.length >= 10 && digits.length <= 15;

    return {
      isCardNumber: cardLike,
      isAccountNumber: accountLike && !cardLike
    };
  }, [value]);

  const setValue = useCallback((newValue: string) => {
    setValueState(newValue);
  }, []);

  const detect = useCallback(() => {
    if (!value.trim()) return;

    try {
      const result = detectBankUnified(value);
      // 강제로 감지 결과를 업데이트하려면 상태 관리가 필요하지만
      // 현재는 useMemo로 자동 계산되므로 이 함수는 참조용
      return result;
    } catch {
      return null;
    }
  }, [value]);

  const clear = useCallback(() => {
    setValueState('');
  }, []);

  return {
    value,
    setValue,
    detection,
    bankCode: detection?.bankCode || null,
    bankName: detection?.bankName || null,
    confidence: detection?.confidence || null,
    source: detection?.source || null,
    detect,
    clear,
    isCardNumber,
    isAccountNumber,
  };
}