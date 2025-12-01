import React from 'react';
import { useBankDetection, UseBankDetectionOptions } from '../hooks/useBankDetection';

export interface BankDetectionInputProps extends UseBankDetectionOptions {
  /** 입력 필드의 placeholder 텍스트 */
  placeholder?: string;

  /** CSS 클래스명 */
  className?: string;

  /** 인라인 스타일 */
  style?: React.CSSProperties;

  /** 비활성화 여부 */
  disabled?: boolean;

  /** 값 변경 시 콜백 */
  onValueChange?: (value: string, bankInfo: {
    bankCode: string | null;
    bankName: string | null;
    confidence: 'high' | 'medium' | 'low' | null;
  }) => void;

  /** 은행 감지 시 콜백 */
  onBankDetected?: (bankCode: string | null, bankName: string | null, confidence: 'high' | 'medium' | 'low') => void;

  /** 입력 타입이 변경될 때 콜백 */
  onTypeDetected?: (isCard: boolean, isAccount: boolean) => void;
}

/**
 * 계좌번호 또는 카드번호를 입력받아 자동으로 은행을 감지하는 컴포넌트
 *
 * @example
 * ```tsx
 * <BankDetectionInput
 *   placeholder="계좌번호 또는 카드번호를 입력하세요"
 *   onBankDetected={(code, name, confidence) => {
 *     console.log(`${name} 감지됨 (신뢰도: ${confidence})`);
 *   }}
 * />
 * ```
 */
export const BankDetectionInput: React.FC<BankDetectionInputProps> = ({
  placeholder = "계좌번호 또는 카드번호를 입력하세요",
  className,
  style,
  disabled = false,
  detectOnChange = true,
  minLength = 10,
  onValueChange,
  onBankDetected,
  onTypeDetected,
  ...props
}) => {
  const {
    value,
    setValue,
    bankCode,
    bankName,
    confidence,
    source,
    isCardNumber,
    isAccountNumber,
  } = useBankDetection('', { detectOnChange, minLength });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (onValueChange) {
      onValueChange(newValue, {
        bankCode,
        bankName,
        confidence,
      });
    }
  };

  React.useEffect(() => {
    if (onBankDetected && bankCode && bankName && confidence) {
      onBankDetected(bankCode, bankName, confidence);
    }
  }, [bankCode, bankName, confidence, onBankDetected]);

  React.useEffect(() => {
    if (onTypeDetected) {
      onTypeDetected(isCardNumber, isAccountNumber);
    }
  }, [isCardNumber, isAccountNumber, onTypeDetected]);

  const getBorderColor = () => {
    if (!value.trim()) return '#d1d5db';
    if (bankName && confidence === 'high') return '#10b981'; // 초록색
    if (bankName && confidence === 'medium') return '#f59e0b'; // 주황색
    if (confidence === 'low') return '#ef4444'; // 빨간색
    return '#d1d5db';
  };

  const getInputTypeLabel = () => {
    if (isCardNumber) return '카드번호';
    if (isAccountNumber) return '계좌번호';
    return '번호';
  };

  const getConfidenceColor = (conf: string | null) => {
    switch (conf) {
      case 'high': return '#10b981';
      case 'medium': return '#f59e0b';
      case 'low': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const baseStyle: React.CSSProperties = {
    width: '100%',
    padding: '12px 16px',
    border: `2px solid ${getBorderColor()}`,
    borderRadius: '8px',
    fontSize: '16px',
    fontFamily: 'system-ui, sans-serif',
    transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
    outline: 'none',
    ...style,
  };

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        className={className}
        style={baseStyle}
        {...props}
      />

      {value.trim() && (
        <div style={{ marginTop: '8px', fontSize: '14px', lineHeight: '1.4' }}>
          {/* 감지된 은행 정보 */}
          {bankName ? (
            <div style={{ marginBottom: '4px' }}>
              <span style={{
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: '#f3f4f6',
                padding: '2px 8px',
                borderRadius: '4px',
                marginRight: '8px'
              }}>
                {bankName}
              </span>
              <span style={{
                color: getConfidenceColor(confidence),
                fontSize: '12px',
                fontWeight: '500'
              }}>
                {confidence === 'high' ? '높은 신뢰도' :
                 confidence === 'medium' ? '보통 신뢰도' : '낮은 신뢰도'}
              </span>
            </div>
          ) : (
            <div style={{ color: '#6b7280', marginBottom: '4px' }}>
              은행을 감지할 수 없습니다
            </div>
          )}

          {/* 입력 타입 및 감지 소스 */}
          <div style={{ fontSize: '12px', color: '#9ca3af' }}>
            <span>타입: {getInputTypeLabel()}</span>
            {source && source !== 'unknown' && (
              <>
                {' | '}
                <span>
                  감지방법: {
                    source === 'card_bin' ? 'BIN 코드' :
                    source === 'account_prefix' ? '계좌 PREFIX' :
                    source === 'account_length' ? '계좌 길이' : '기타'
                  }
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};