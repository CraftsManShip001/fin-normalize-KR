import React from 'react';
import { useAccountNumber, UseAccountNumberOptions } from '../hooks/useAccountNumber';

export interface AccountInputProps extends UseAccountNumberOptions {
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onValueChange?: (value: string, isValid: boolean) => void;
  onBankDetect?: (bank: string, bankName: string) => void;
}

// 계좌번호 입력 컴포넌트
// headless hook + input 조합으로 구성
export const AccountInput: React.FC<AccountInputProps> = ({
  placeholder = "계좌번호를 입력하세요",
  className,
  style,
  disabled = false,
  autoFormat = true,
  validateOnChange = true,
  onValueChange,
  onBankDetect,
  ...props
}) => {
  const {
    value,
    setValue,
    isValid,
    bank,
    bankName,
  } = useAccountNumber('', { autoFormat, validateOnChange });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (onValueChange) {
      onValueChange(newValue, isValid);
    }
  };

  React.useEffect(() => {
    if (onBankDetect && bank !== 'unknown') {
      onBankDetect(bank, bankName);
    }
  }, [bank, bankName, onBankDetect]);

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
        maxLength={17} // 14자리 + 2개 하이픈
        {...props}
      />
      {value && (
        <div style={{ marginTop: '4px', fontSize: '12px', color: '#6b7280' }}>
          {bankName && bankName !== '알 수 없는 은행' && (
            <span>은행: {bankName} | </span>
          )}
          <span style={{ color: isValid ? '#10b981' : '#ef4444' }}>
            {isValid ? '유효' : '유효하지 않음'}
          </span>
        </div>
      )}
    </div>
  );
};