// AITask : ai가 추천한 할일 타입 정의
export interface AITask {
  id: number;
  title: string;
  description: string;
  added?: boolean;
}

// UI에서 사용할 가공된 할 일 데이터 타입
export interface UITask {
  id: string | number;
  text: string;
  checked: boolean;
}

// API 에서 받아오는/보내는 데이터 타입 (백엔드 스키마와 일치)
export interface TaskContentItem {
  checked: boolean;
  text: string;
}

export interface ApiTaskItem {
  id: number;
  week: number;
  content: TaskContentItem[];
}

// 할 일 등록/수정을 요청할 때 보낼 데이터 타입
export interface TaskRequest {
  week: number;
  contents: TaskContentItem[];
}

// AI 할 일 추천 API에 보낼 요청 본문(Body)의 타입
export interface TaskRecommendationRequest {
  userData: {
    [key: string]: any;
  };
}

// AI 추천 응답 타입
export interface TaskRecommendationContentItem {
  added: boolean;
  task: string;
  comment: string;
}

export interface TaskRecommendationServerResponse {
  date: string;
  recommendedContents: TaskRecommendationContentItem[];
}
