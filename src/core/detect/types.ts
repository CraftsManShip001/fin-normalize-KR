export type DetectType = 'card' | 'account' | 'biz' | 'amount' | 'unknown';

export interface DetectedInfo {
  type: DetectType;
  value: string;
  confidence: number; // 0-1 사이의 신뢰도
  position: {
    start: number;
    end: number;
  };
}

export interface DetectResult {
  original: string;
  detected: DetectedInfo[];
}