import type { CropCategory } from '../data/crops';

type PeriodOption = '3개월 이하' | '6개월 이하' | '상관없음';
type DifficultyOption = '상' | '중' | '하' | '상관없음';
type CompanionOption =
  | '아이와 함께'
  | '가족과 함께'
  | '부부와 함께'
  | '친구와 함께'
  | '나 홀로'
  | '상관없음';
type FrequencyOption =
  | '주 1회 미만'
  | '주 1~2회'
  | '주 3~4회'
  | '거의 매일'
  | '상관없음';

// 서버로 보낼 설문 답변의 타입
export interface SurveyAnswers {
  period?: PeriodOption;
  preferredCrops?: CropCategory[];
  dislikedCrops?: CropCategory[];
  difficulty?: DifficultyOption;
  companion?: CompanionOption;
  frequency?: FrequencyOption;
}

// 서버로부터 받을 추천 결과 작물의 타입
export interface RecommendedCrop {
  cropRefId: number;
  nickname: string;
  score: number;
}

// 추천 API 응답의 content 필드 타입을 정의합니다.
export interface SurveyResultContent {
  surveyId: number;
  cropRecommends: RecommendedCrop[];
}
