// 금액 파싱 유틸리티

// 한글 숫자 매핑
const KOREAN_NUMBERS: { [key: string]: number } = {
  '영': 0, '일': 1, '이': 2, '삼': 3, '사': 4,
  '오': 5, '육': 6, '칠': 7, '팔': 8, '구': 9,
  '한': 1, '두': 2, '세': 3, '네': 4, '다섯': 5,
  '여섯': 6, '일곱': 7, '여덟': 8, '아홉': 9
};

// 한글 단위 매핑
const UNIT_MAP: { [key: string]: number } = {
  '원': 1,
  '십': 10,
  '백': 100,
  '천': 1000,
  '만': 10000,
  '십만': 100000,
  '백만': 1000000,
  '천만': 10000000,
  '억': 100000000,
  '조': 1000000000000,
};

// 문자열에서 숫자 추출 및 변환
export function parseAmount(input: string): number {
  if (!input) return 0;

  const text = input.toLowerCase().trim();

  // 1. 기본 숫자 + 콤마 형태 처리 (₩50,000, $100)
  const basicNumberMatch = text.match(/[\d,]+/);
  if (basicNumberMatch) {
    const numberStr = basicNumberMatch[0].replace(/,/g, '');
    const basicNumber = parseFloat(numberStr);

    if (!isNaN(basicNumber)) {
      // 단위가 있는지 확인
      const unitMatch = text.match(/([만억조천백십])/);
      if (unitMatch) {
        const unit = unitMatch[1];
        if (unit && UNIT_MAP[unit]) {
          return basicNumber * UNIT_MAP[unit];
        }
      }
      return basicNumber;
    }
  }

  // 2. 순수 한국어 숫자 처리 (십만 이천원, 삼백만원)
  return parseKoreanNumber(text);
}

// 한국어 숫자 파싱 함수 (개선된 버전)
function parseKoreanNumber(text: string): number {
  let result = 0;

  // 큰 단위부터 처리 (조 -> 억 -> 만 -> 기본)
  const sections = [
    { unit: '조', multiplier: 1000000000000 },
    { unit: '억', multiplier: 100000000 },
    { unit: '만', multiplier: 10000 }
  ];

  let remainingText = text;

  // 조, 억, 만 단위 처리
  for (const section of sections) {
    const sectionRegex = new RegExp(`([^조억만]*?)${section.unit}`, 'g');
    const match = sectionRegex.exec(remainingText);

    if (match && match[1]) {
      const sectionText = match[1].trim();
      const sectionValue = parseBasicKoreanNumber(sectionText);
      if (sectionValue > 0) {
        result += sectionValue * section.multiplier;
      }
      remainingText = remainingText.replace(match[0], '');
    }
  }

  // 나머지 기본 단위 처리 (천, 백, 십, 일)
  const remainingValue = parseBasicKoreanNumber(remainingText.replace(/원/g, ''));
  result += remainingValue;

  return result;
}

// 기본 한국어 숫자 파싱 (천 단위 이하)
function parseBasicKoreanNumber(text: string): number {
  if (!text || text.trim() === '') return 0;

  let result = 0;
  let current = 0;

  // 문자별로 처리
  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (!char) continue;

    // 아라비아 숫자
    if (char >= '0' && char <= '9') {
      current = current * 10 + parseInt(char, 10);
    }
    // 한글 숫자
    else if (char in KOREAN_NUMBERS) {
      const koreanValue = KOREAN_NUMBERS[char];
      if (koreanValue !== undefined) {
        if (current === 0) {
          current = koreanValue;
        } else {
          current = current * 10 + koreanValue;
        }
      }
    }
    // 단위 (십, 백, 천)
    else if (char === '천') {
      if (current === 0) current = 1; // "천원" -> "일천원"
      result += current * 1000;
      current = 0;
    }
    else if (char === '백') {
      if (current === 0) current = 1; // "백원" -> "일백원"
      result += current * 100;
      current = 0;
    }
    else if (char === '십') {
      if (current === 0) current = 1; // "십원" -> "일십원"
      result += current * 10;
      current = 0;
    }
  }

  return result + current;
}

// 통화 기호 감지
export function detectCurrency(input: string): string {
  if (input.includes('₩') || input.includes('원')) return 'KRW';
  if (input.includes('$')) return 'USD';
  if (input.includes('¥')) return 'JPY';
  if (input.includes('€')) return 'EUR';
  return 'KRW'; // 기본값
}

// 금액 포맷팅
export function formatAmount(amount: number, currency: string = 'KRW'): string {
  const formatted = amount.toLocaleString('ko-KR');

  switch (currency) {
    case 'USD':
      return `$${formatted}`;
    case 'JPY':
      return `¥${formatted}`;
    case 'EUR':
      return `€${formatted}`;
    case 'KRW':
    default:
      return `₩${formatted}`;
  }
}