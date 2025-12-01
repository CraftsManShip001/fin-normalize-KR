import React from 'react';
import { useAmount, UseAmountOptions } from '../hooks/useAmount';

export interface AmountInputProps extends UseAmountOptions {
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  onValueChange?: (value: string, numericValue: number, isValid: boolean) => void;
  showCurrency?: boolean;
}

// 금액 입력 컴포넌트
// headless hook + input 조합으로 구성
export const AmountInput: React.FC<AmountInputProps> = ({
  placeholder = "금액을 입력하세요",
  className,
  style,
  disabled = false,
  autoFormat = true,
  currency = 'KRW',
  validateOnChange = true,
  onValueChange,
  showCurrency = true,
  ...props
}) => {
  const {
    value,
    setValue,
    isValid,
    numericValue,
  } = useAmount('', { autoFormat, currency, validateOnChange });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);

    if (onValueChange) {
      onValueChange(newValue, numericValue, isValid);
    }
  };

  const baseStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px 12px',
    border: `1px solid ${isValid ? '#10b981' : value ? '#ef4444' : '#d1d5db'}`,
    borderRadius: '6px',
    fontSize: '16px',
    fontFamily: 'monospace',
    transition: 'border-color 0.2s ease',
    textAlign: 'right',
    ...style,
  };

  const currencySymbol = currency === 'KRW' ? '₩' : currency === 'USD' ? '$' : '¥';

  return (
    <div>
      <div style={{ position: 'relative' }}>
        {showCurrency && (
          <span
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#6b7280',
              fontSize: '16px',
              zIndex: 1,
            }}
          >
            {currencySymbol}
          </span>
        )}
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={className}
          style={{
            ...baseStyle,
            paddingLeft: showCurrency ? '32px' : '12px',
          }}
          {...props}
        />
      </div>
      {value && (
        <div style={{ marginTop: '4px', fontSize: '12px', color: '#6b7280' }}>
          <span>숫자 값: {numericValue.toLocaleString()} | </span>
          <span style={{ color: isValid ? '#10b981' : '#ef4444' }}>
            {isValid ? '유효' : '유효하지 않음'}
          </span>
        </div>
      )}
    </div>
  );
};