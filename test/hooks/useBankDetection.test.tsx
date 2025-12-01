import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { useBankDetection } from '../../src/hooks/useBankDetection';

describe('useBankDetection Hook', () => {
  describe('기본 기능', () => {
    it('초기 상태가 올바르게 설정되어야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      expect(result.current.value).toBe('');
      expect(result.current.detection).toBeNull();
      expect(result.current.bankCode).toBeNull();
      expect(result.current.bankName).toBeNull();
      expect(result.current.confidence).toBeNull();
      expect(result.current.source).toBeNull();
      expect(result.current.isCardNumber).toBe(false);
      expect(result.current.isAccountNumber).toBe(false);
    });

    it('초기값이 있을 때 올바르게 설정되어야 함', () => {
      const { result } = renderHook(() =>
        useBankDetection('4300123456789012')
      );

      expect(result.current.value).toBe('4300123456789012');
      expect(result.current.bankCode).toBe('kb');
      expect(result.current.bankName).toBe('KB국민은행');
      expect(result.current.isCardNumber).toBe(true);
    });
  });

  describe('카드번호 감지', () => {
    it('KB국민카드를 올바르게 감지해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('4300-1234-5678-9012');
      });

      expect(result.current.bankCode).toBe('kb');
      expect(result.current.bankName).toBe('KB국민은행');
      expect(result.current.confidence).toBe('high');
      expect(result.current.source).toBe('card_bin');
      expect(result.current.isCardNumber).toBe(true);
      expect(result.current.isAccountNumber).toBe(false);
    });

    it('신한카드를 올바르게 감지해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('5409123456789012');
      });

      expect(result.current.bankCode).toBe('shinhan');
      expect(result.current.bankName).toBe('신한은행');
      expect(result.current.confidence).toBe('high');
      expect(result.current.isCardNumber).toBe(true);
    });

    it('카드전문사는 은행 정보가 null이어야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('4131123456789012'); // 삼성카드
      });

      expect(result.current.bankCode).toBeNull();
      expect(result.current.bankName).toBeNull();
      expect(result.current.confidence).toBe('high');
      expect(result.current.source).toBe('card_bin');
      expect(result.current.isCardNumber).toBe(true);
    });
  });

  describe('계좌번호 감지', () => {
    it('KB국민은행 계좌를 올바르게 감지해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('123-456-789012');
      });

      expect(result.current.bankCode).toBe('kb');
      expect(result.current.bankName).toBe('KB국민은행');
      expect(result.current.confidence).toBe('high');
      expect(result.current.source).toBe('account_prefix');
      expect(result.current.isAccountNumber).toBe(true);
      expect(result.current.isCardNumber).toBe(false);
    });

    it('하나은행 계좌를 올바르게 감지해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('12812345678901');
      });

      expect(result.current.bankCode).toBe('hana');
      expect(result.current.bankName).toBe('하나은행');
      expect(result.current.confidence).toBe('high');
    });
  });

  describe('옵션 설정', () => {
    it('detectOnChange가 false일 때 자동 감지하지 않아야 함', () => {
      const { result } = renderHook(() =>
        useBankDetection('', { detectOnChange: false })
      );

      act(() => {
        result.current.setValue('4300123456789012');
      });

      expect(result.current.detection).toBeNull();
      expect(result.current.bankCode).toBeNull();
    });

    it('minLength 옵션이 작동해야 함', () => {
      const { result } = renderHook(() =>
        useBankDetection('', { minLength: 15 })
      );

      act(() => {
        result.current.setValue('12345678901'); // 11자리 - minLength보다 짧음
      });

      expect(result.current.detection).toBeNull();

      act(() => {
        result.current.setValue('123456789012345'); // 15자리 - minLength와 같음
      });

      expect(result.current.detection).not.toBeNull();
    });
  });

  describe('유틸리티 함수', () => {
    it('clear 함수가 올바르게 작동해야 함', () => {
      const { result } = renderHook(() => useBankDetection('4300123456789012'));

      expect(result.current.value).toBe('4300123456789012');
      expect(result.current.bankCode).toBe('kb');

      act(() => {
        result.current.clear();
      });

      expect(result.current.value).toBe('');
      expect(result.current.bankCode).toBeNull();
    });

    it('detect 함수가 호출 가능해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('4300123456789012');
      });

      expect(typeof result.current.detect).toBe('function');

      // detect 함수를 호출해도 에러가 발생하지 않아야 함
      expect(() => {
        result.current.detect();
      }).not.toThrow();
    });
  });

  describe('타입 판별', () => {
    it('13자리 카드번호를 카드로 인식해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('4300123456789'); // 13자리
      });

      expect(result.current.isCardNumber).toBe(true);
      expect(result.current.isAccountNumber).toBe(false);
    });

    it('11자리 숫자를 계좌번호로 인식해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('12345678901'); // 11자리
      });

      expect(result.current.isCardNumber).toBe(false);
      expect(result.current.isAccountNumber).toBe(true);
    });

    it('19자리 카드번호를 카드로 인식해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('1234567890123456789'); // 19자리
      });

      expect(result.current.isCardNumber).toBe(true);
      expect(result.current.isAccountNumber).toBe(false);
    });
  });

  describe('에러 처리', () => {
    it('잘못된 입력에 대해 에러를 발생시키지 않아야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      expect(() => {
        act(() => {
          result.current.setValue('invalid-input');
        });
      }).not.toThrow();

      expect(result.current.detection).toBeNull();
    });

    it('빈 문자열에 대해 올바르게 처리해야 함', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('');
      });

      expect(result.current.detection).toBeNull();
      expect(result.current.isCardNumber).toBe(false);
      expect(result.current.isAccountNumber).toBe(false);
    });
  });

  describe('실제 사용 시나리오', () => {
    it('사용자가 카드번호를 점진적으로 입력하는 시나리오', () => {
      const { result } = renderHook(() => useBankDetection());

      // 너무 짧은 입력 - 감지 안됨
      act(() => {
        result.current.setValue('43');
      });
      expect(result.current.detection).toBeNull();

      // 중간 길이 입력 - 아직 감지 안됨
      act(() => {
        result.current.setValue('430012');
      });
      expect(result.current.detection).toBeNull();

      // 충분한 길이 - 감지됨
      act(() => {
        result.current.setValue('430012345678');
      });
      expect(result.current.bankCode).toBe('kb');

      // 완전한 카드번호
      act(() => {
        result.current.setValue('4300123456789012');
      });
      expect(result.current.bankCode).toBe('kb');
      expect(result.current.confidence).toBe('high');
    });

    it('사용자가 하이픈을 추가하며 입력하는 시나리오', () => {
      const { result } = renderHook(() => useBankDetection());

      act(() => {
        result.current.setValue('4300-1234-5678-9012');
      });

      expect(result.current.bankCode).toBe('kb');
      expect(result.current.bankName).toBe('KB국민은행');
    });
  });
});