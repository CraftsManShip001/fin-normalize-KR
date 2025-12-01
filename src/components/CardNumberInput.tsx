import React from 'react';
import { useCardNumber, UseCardNumberOptions } from '../hooks/useCardNumber';

export interface CardNumberInputProps extends UseCardNumberOptions {
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onValueChange?: (value: string, isValid: boolean) => void;
  onIssuerDetect?: (issuer: string, scheme: string) => void;
  onBankDetect?: (bankCode: string | null, bankName: string | null) => void;
}

// 카드번호 입력 컴포넌트
// headless hook + input 조합으로 구성
export const CardNumberInput: React.FC<CardNumberInputProps> = ({
  placeholder = "카드번호를 입력하세요",
  className,
  style,
  disabled = false,
  autoFormat = true,
  validateOnChange = true,
  onValueChange,
  onIssuerDetect,
  onBankDetect,
  ...props
}) => {
  const {
    value,
    setValue,
    isValid,
    issuer,
    scheme,
    bankCode,
    bankName,
  } = useCardNumber('', { autoFormat, validateOnChange });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (onValueChange) {
      onValueChange(newValue, isValid);
    }
  };

  React.useEffect(() => {
    if (onIssuerDetect && issuer !== 'unknown') {
      onIssuerDetect(issuer, scheme);
    }
  }, [issuer, scheme, onIssuerDetect]);

  React.useEffect(() => {
    if (onBankDetect) {
      onBankDetect(bankCode, bankName);
    }
  }, [bankCode, bankName, onBankDetect]);

  const baseStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px 12px',
    border: `1px solid ${isValid ? '#10b981' : value ? '#ef4444' : '#d1d5db'}`,
    borderRadius: '6px',
    fontSize: '16px',
    fontFamily: 'monospace',
    transition: 'border-color 0.2s ease',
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
        maxLength={19} // 16자리 + 3개 하이픈
        {...props}
      />
      {value && (
        <div style={{ marginTop: '4px', fontSize: '12px', color: '#6b7280' }}>
          {bankName && (
            <span style={{ fontWeight: 'bold', color: '#3b82f6' }}>
              은행: {bankName} |
            </span>
          )}
          {issuer !== 'unknown' && (
            <span>발급사: {issuer.toUpperCase()} | </span>
          )}
          {scheme !== 'unknown' && (
            <span>카드사: {scheme.toUpperCase()} | </span>
          )}
          <span style={{ color: isValid ? '#10b981' : '#ef4444' }}>
            {isValid ? '유효' : '유효하지 않음'}
          </span>
        </div>
      )}
    </div>
  );
};