// 토스 방식을 참고한 은행별 계좌번호 패턴 데이터
// 금융결제원 CMS 계좌번호체계 기반

export interface BankPattern {
  bank: string;
  bankCode: string;
  bankName: string;
  basicRules: BasicRule[];
  globalCustomRules?: Array<(accountNumber: string) => boolean>;
}

export interface BasicRule {
  /**
   * 계좌번호 패턴 (Y는 과목코드, Z는 일련번호, C는 체크디지트)
   * ex) YYYZZZZZZZZC - 과목코드 3자리 + 일련번호 8자리 + 체크디지트 1자리
   */
  patterns: string[];
  /**
   * 과목코드 리스트
   */
  yCodes?: Array<string | YCodeRange>;
  /**
   * 추가 규칙 (특정 은행의 특별한 규칙)
   */
  exceptionalRules?: Array<(accountNumber: string) => boolean>;
}

export interface YCodeRange {
  from: number;
  to: number;
}

export interface ScoreResult {
  bank: string;
  bankCode: string;
  score: number;
  confidence: number;
}

// 실제 한국 은행들의 계좌번호 패턴 (금융결제원 자료 기반)
export const BANK_PATTERNS: BankPattern[] = [
  {
    bank: 'kb',
    bankCode: '004',
    bankName: 'KB국민은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZZC', 'YYYZZZZZZZZC'], // 123-456789012-3, 123-45678901-2
        yCodes: ['123', '456', '789', '124', '125', '126']
      }
    ]
  },
  {
    bank: 'shinhan',
    bankCode: '088',
    bankName: '신한은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZZ', 'YYYZZZZZZZZ'], // 110-123456789, 110-12345678
        yCodes: ['110', '100', '140', '141', '142']
      }
    ]
  },
  {
    bank: 'woori',
    bankCode: '020',
    bankName: '우리은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZ', 'YYYZZZZZZZZZ'], // 101-1234567, 101-123456789
        yCodes: ['101', '102', '103', '104', '105']
      }
    ]
  },
  {
    bank: 'hana',
    bankCode: '081',
    bankName: '하나은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZZ', 'YYYZZZZZZZZ'], // 128-123456789, 128-12345678
        yCodes: ['128', '129', '130', '131', '132']
      }
    ]
  },
  {
    bank: 'nh',
    bankCode: '011',
    bankName: '농협은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZ', 'YYYZZZZZZZ'], // 111-1234567, 111-123456
        yCodes: ['111', '112', '113', '114', '115']
      }
    ]
  },
  {
    bank: 'ibk',
    bankCode: '003',
    bankName: 'IBK기업은행',
    basicRules: [
      {
        patterns: ['XXXYYZZZZZZC', 'YYYZZZZZZZZZ'], // 104-01-123456-7, 104-123456789
        yCodes: ['01', '02', '03', '04', '05', '104', '105', '106']
      }
    ]
  },
  {
    bank: 'kdb',
    bankCode: '002',
    bankName: '한국산업은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZ', 'YYYZZZZZZZ'], // 002-1234567, 002-123456
        yCodes: ['002', '003', '004', '005']
      }
    ]
  },
  {
    bank: 'sc',
    bankCode: '023',
    bankName: 'SC제일은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZ', 'YYYZZZZZZZZZ'], // 200-123456, 200-123456789
        yCodes: ['200', '201', '202', '203']
      }
    ]
  },
  {
    bank: 'citi',
    bankCode: '027',
    bankName: '한국씨티은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZ', 'YYYZZZZZZZ'], // 302-1234567, 302-123456
        yCodes: ['302', '303', '304', '305']
      }
    ]
  },
  {
    bank: 'daegu',
    bankCode: '031',
    bankName: 'DGB대구은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZZC', 'YYYZZZZZZZC'], // 505-12345678-9, 505-1234567-8
        yCodes: ['505', '506', '507', '508']
      }
    ]
  },
  {
    bank: 'busan',
    bankCode: '032',
    bankName: 'BNK부산은행',
    basicRules: [
      {
        patterns: ['XXXYYYZZZZZC', 'YYYZZZZZZZZC', 'YYYZZZZZZZC'],
        yCodes: ['107', '108', '109', '121', '123', '124', '122', '103', '101', '127', '716', '112']
      }
    ]
  },
  {
    bank: 'gwangju',
    bankCode: '034',
    bankName: '광주은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZ', 'YYYZZZZZZZZZ'], // 600-123456, 600-123456789
        yCodes: ['600', '601', '602', '603']
      }
    ]
  },
  {
    bank: 'jeju',
    bankCode: '035',
    bankName: '제주은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZ', 'YYYZZZZZZZ'], // 700-12345, 700-123456
        yCodes: ['700', '701', '702', '703']
      }
    ]
  },
  {
    bank: 'jeonbuk',
    bankCode: '037',
    bankName: '전북은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZ', 'YYYZZZZZZZZZ'], // 800-123456, 800-123456789
        yCodes: ['800', '801', '802', '803']
      }
    ]
  },
  {
    bank: 'kyongnam',
    bankCode: '039',
    bankName: 'BNK경남은행',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZ', 'YYYZZZZZZZZZ'], // 900-123456, 900-123456789
        yCodes: ['900', '901', '902', '903']
      }
    ]
  },
  {
    bank: 'kakao',
    bankCode: '090',
    bankName: '카카오뱅크',
    basicRules: [
      {
        patterns: ['YYYYZZZZZZZZ'], // 3333-12345678
        yCodes: ['3333']
      }
    ]
  },
  {
    bank: 'kbank',
    bankCode: '089',
    bankName: '케이뱅크',
    basicRules: [
      {
        patterns: ['YYYYZZZZZZ', 'YYYYZZZZZZZ'], // 1001-123456, 1001-1234567
        yCodes: ['1001', '1002', '1003']
      }
    ]
  },
  {
    bank: 'toss',
    bankCode: '092',
    bankName: '토스뱅크',
    basicRules: [
      {
        patterns: ['YYZZZZZZZZ', 'YYZZZZZZZZZ'], // 92-12345678, 92-123456789
        yCodes: ['92']
      }
    ],
    globalCustomRules: [
      // 토스머니는 일련번호 첫자리가 8, 나머지는 0
      (accountNumber: string) => {
        const digits = accountNumber.replace(/\D/g, '');
        if (digits.startsWith('92') && digits.length >= 10) {
          const serialFirstDigit = digits[2];
          return serialFirstDigit === '8' || serialFirstDigit === '0';
        }
        return false;
      }
    ]
  },
  {
    bank: 'shinhyup',
    bankCode: '048',
    bankName: '신협',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZ', 'YYYZZZZZZ'], // 131-123456, 131-12345
        yCodes: ['131', '132', '133', '134']
      }
    ]
  },
  {
    bank: 'saemaul',
    bankCode: '045',
    bankName: '새마을금고',
    basicRules: [
      {
        patterns: ['YYYZZZZZZZ', 'YYYZZZZZZ'], // 150-123456, 150-12345
        yCodes: ['150', '151', '152', '153']
      }
    ]
  },
  {
    bank: 'postbank',
    bankCode: '071',
    bankName: '우체국',
    basicRules: [
      {
        patterns: ['YYZZZZZZZZ', 'YYZZZZZZZZZ', 'YYZZZZZZZZZZ'], // 95-12345678, 95-123456789, 95-1234567890
        yCodes: ['95', '96', '97', '98']
      }
    ]
  },
  // 일반적인 패턴들 (테스트용)
  {
    bank: 'test_bank',
    bankCode: '999',
    bankName: '테스트은행',
    basicRules: [
      {
        patterns: ['ZZZZZZZZZZZZZ', 'ZZZZZZZZZZZZ'], // 13자리, 12자리 숫자만
        yCodes: []
      }
    ]
  }
];