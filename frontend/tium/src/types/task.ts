// 임시 Task 타입 정의

// AITask : ai가 추천한 할일 타입 정의
export interface Task {
  id: number;
  title: string;
  description: string;
}

// 개별 Task 아이템 타입
export interface TaskItem {
  id: number;
  plant_id: number;
  date: string;
  contents: string;
}

// UI에서 사용할 가공된 할 일 데이터 타입
export interface UITask {
  id: string | number;
  text: string;
  completed: boolean;
}
