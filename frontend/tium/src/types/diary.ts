// 일지 작성 폼 데이터 타입
export interface DiaryFormData {
  title: string;
  content: string;
  images: File[];
}

// API 요청용 일지 데이터 타입
export interface DiaryRequest {
  title: string;
  content: string;
  images: File[];
}

// 일지 응답
export interface DiaryResponse {
  id: number;
  cropId: number;
  cropAlias: string;
  title: string;
  content: string;
  imageUrl: string[];
  createdAt: string;
  updatedAt: string;
}

// 일지 목록 응답 타입
export interface DiaryListResponse {
  diaries: DiaryResponse[];
  count: number;
}

// 일지 상세 응답 타입
export interface DiaryDetailResponse {
  id: number;
  cropId: number;
  cropAlias: string;
  title: string;
  content: string;
  imageUrl: string[];
  createdAt: string;
  updatedAt: string;
}
