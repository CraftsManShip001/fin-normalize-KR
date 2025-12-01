import { PATTERNS, calculateConfidence } from './patterns';
import { DetectedInfo, DetectResult, DetectType } from './types';

// 문자열에서 금융 데이터 자동 감지
export function detectFinancialData(input: string): DetectResult {
  const detected: DetectedInfo[] = [];

  // 각 패턴별로 매칭 수행
  Object.entries(PATTERNS).forEach(([type, pattern]) => {
    const matches = Array.from(input.matchAll(pattern));

    matches.forEach(match => {
      if (match.index !== undefined) {
        const value = match[0];
        const confidence = calculateConfidence(type, value);

        // 최소 신뢰도 임계값
        if (confidence >= 0.3) {
          detected.push({
            type: type as DetectType,
            value,
            confidence,
            position: {
              start: match.index,
              end: match.index + value.length,
            },
          });
        }
      }
    });
  });

  // 신뢰도 순으로 정렬
  detected.sort((a, b) => b.confidence - a.confidence);

  // 중복 제거 (같은 위치의 다른 타입 매칭)
  const filtered = detected.filter((item, index) => {
    return !detected.slice(0, index).some(prev =>
      item.position.start >= prev.position.start &&
      item.position.end <= prev.position.end
    );
  });

  return {
    original: input,
    detected: filtered,
  };
}

// 특정 타입의 데이터만 감지
export function detectSpecificType(input: string, type: DetectType): DetectedInfo[] {
  const result = detectFinancialData(input);
  return result.detected.filter(item => item.type === type);
}