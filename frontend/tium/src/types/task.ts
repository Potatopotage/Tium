// AITask : ai가 추천한 할일 타입 정의
export interface Task {
  id: number;
  title: string;
  description: string;
}

// UI에서 사용할 가공된 할 일 데이터 타입
export interface UITask {
  id: string | number;
  text: string;
  checked: boolean;
}

// API 에서 받아오는 데이터 타입
interface ContentItem {
  checked: boolean;
  text: string;
}

export interface ApiTaskItem {
  id: number;
  week: number;
  content: ContentItem[];
}

// 할 일 등록/수정을 요청할 때 보낼 데이터 타입
export interface TaskRequest {
  week: number;
  contents: ContentItem[];
}
