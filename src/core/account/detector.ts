import { BANK_PATTERNS, BankPattern, BasicRule, ScoreResult, YCodeRange } from './bank-patterns';

export interface DetectorProps {
  accountNumber: string;
  additionalRuleScore?: number;
}

export interface DetectAccountNumberProps {
  accountNumber: string;
  length?: number;
  additionalRuleScore?: number;
}

/**
 * 개별 은행의 detector를 생성하는 함수 (토스 방식)
 */
export function generateDetector(pattern: BankPattern): (props: DetectorProps) => ScoreResult {
  return ({ accountNumber, additionalRuleScore = 0.5 }: DetectorProps): ScoreResult => {
    const digits = accountNumber.replace(/\D/g, '');
    let score = 0;
    let confidence = 0;

    // 1. Basic Rule 검사 (과목코드 기반)
    for (const rule of pattern.basicRules) {
      const ruleScore = evaluateBasicRule(digits, rule);
      score += ruleScore.score;
      confidence = Math.max(confidence, ruleScore.confidence);
    }

    // 2. Global Custom Rules 검사 (은행별 특별 규칙)
    if (pattern.globalCustomRules) {
      for (const customRule of pattern.globalCustomRules) {
        try {
          if (customRule(digits)) {
            score += additionalRuleScore;
            confidence = Math.max(confidence, 0.7);
          }
        } catch (error) {
          // 커스텀 룰 실행 중 오류가 발생해도 계속 진행
          continue;
        }
      }
    }

    return {
      bank: pattern.bank,
      bankCode: pattern.bankCode,
      score,
      confidence: Math.min(confidence, 1.0)
    };
  };
}

/**
 * Basic Rule 평가 함수
 */
function evaluateBasicRule(digits: string, rule: BasicRule): { score: number; confidence: number } {
  let bestScore = 0;
  let bestConfidence = 0;

  for (const pattern of rule.patterns) {
    const patternResult = evaluatePattern(digits, pattern, rule.yCodes || []);
    if (patternResult.score > bestScore) {
      bestScore = patternResult.score;
      bestConfidence = patternResult.confidence;
    }
  }

  // Exceptional Rules 검사
  if (rule.exceptionalRules) {
    for (const exceptionalRule of rule.exceptionalRules) {
      try {
        if (exceptionalRule(digits)) {
          bestScore += 0.3;
          bestConfidence = Math.max(bestConfidence, 0.6);
        }
      } catch (error) {
        continue;
      }
    }
  }

  return { score: bestScore, confidence: bestConfidence };
}

/**
 * 패턴 평가 함수
 */
function evaluatePattern(
  digits: string,
  pattern: string,
  yCodes: Array<string | YCodeRange>
): { score: number; confidence: number } {
  // 패턴 길이 체크
  if (digits.length !== pattern.length) {
    return { score: 0, confidence: 0 };
  }

  let score = 0;
  let confidence = 0;

  // Y(과목코드) 위치 찾기
  const yPositions: number[] = [];
  for (let i = 0; i < pattern.length; i++) {
    if (pattern[i] === 'Y') {
      yPositions.push(i);
    }
  }

  // Y가 없는 패턴인 경우 (순수 Z 패턴)
  if (yPositions.length === 0) {
    if (yCodes.length === 0) {
      // 과목코드 없이 순수 숫자만으로 판단하는 패턴
      return { score: 0.3, confidence: 0.4 }; // 낮은 점수로 매칭
    }
    return { score: 0, confidence: 0 };
  }

  // 과목코드 추출
  const yCodeFromDigits = yPositions.map(pos => digits[pos]).join('');

  // 과목코드 매칭 검사
  for (const yCode of yCodes) {
    if (typeof yCode === 'string') {
      if (yCodeFromDigits === yCode) {
        score += yCode.length; // 과목코드 길이만큼 점수
        confidence = 0.9;
        break;
      }
      // 부분 매칭도 점수 부여
      if (yCode.startsWith(yCodeFromDigits) || yCodeFromDigits.startsWith(yCode)) {
        score += Math.min(yCode.length, yCodeFromDigits.length) * 0.5;
        confidence = 0.5;
      }
    } else {
      // YCodeRange 처리
      const yCodeNum = parseInt(yCodeFromDigits, 10);
      if (!isNaN(yCodeNum) && yCodeNum >= yCode.from && yCodeNum <= yCode.to) {
        score += yCodeFromDigits.length;
        confidence = 0.8;
        break;
      }
    }
  }

  // 패턴 구조 점수 (기본 구조가 맞으면 추가 점수)
  if (isValidAccountStructure(digits, pattern)) {
    score += 0.3;
    confidence = Math.max(confidence, 0.4);
  }

  return { score, confidence };
}

/**
 * 계좌번호 구조 유효성 검사
 */
function isValidAccountStructure(digits: string, _pattern: string): boolean {
  // 모든 숫자인지 확인
  if (!/^\d+$/.test(digits)) {
    return false;
  }

  // 길이가 적절한지 확인 (10-14자리)
  if (digits.length < 10 || digits.length > 14) {
    return false;
  }

  // 모든 자리가 0인 경우 제외
  if (digits === '0'.repeat(digits.length)) {
    return false;
  }

  // 연속된 같은 숫자가 너무 많은 경우 제외 (7자리 이상)
  const consecutivePattern = /(\d)\1{6,}/;
  if (consecutivePattern.test(digits)) {
    return false;
  }

  return true;
}

/**
 * 모든 은행에 대해 검사하고 스코어 기반으로 정렬된 결과 반환 (토스 방식)
 */
export function detectAccountNumber({
  accountNumber,
  length = 5,
  additionalRuleScore = 0.5
}: DetectAccountNumberProps): Array<{ bank: string; bankName: string; bankCode: string; confidence: number }> {
  const digits = accountNumber.replace(/\D/g, '');

  // 기본 유효성 검사
  if (!digits || digits.length < 10 || digits.length > 14) {
    return [];
  }

  // 모든 은행 detector 실행
  const detectors = BANK_PATTERNS.map(pattern => generateDetector(pattern));
  const results: ScoreResult[] = detectors.map(detector =>
    detector({ accountNumber: digits, additionalRuleScore })
  );

  // 스코어 기준 정렬 및 필터링
  const sortedResults = results
    .filter(result => result.score > 0)
    .sort((a, b) => {
      // 스코어가 높은 순, 스코어가 같으면 confidence 높은 순
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return b.confidence - a.confidence;
    })
    .slice(0, length);

  // 결과 포맷팅
  return sortedResults.map(result => {
    const bankPattern = BANK_PATTERNS.find(p => p.bank === result.bank);
    return {
      bank: result.bank,
      bankName: bankPattern?.bankName ?? '알 수 없는 은행',
      bankCode: result.bankCode,
      confidence: Math.round(result.confidence * 100) / 100
    };
  });
}

/**
 * 단일 은행 추천 (가장 높은 스코어)
 */
export function getBestBankMatch(accountNumber: string): {
  bank: string;
  bankName: string;
  bankCode: string;
  confidence: number;
} | null {
  const results = detectAccountNumber({ accountNumber, length: 1 });
  const firstResult = results[0];
  return firstResult ? firstResult : null;
}