// 작물 등록 요청 데이터 타입
export interface RegisterCropRequest {
  plantingDate: string;
  harvestDate: string;
  cropStatus: string;
  cropAlias: string;
  cropRefId: string;
  surveyId?: number;
}

// 작물 상세 정보 데이터의 타입 정의
export interface CropDetailData {
  id: number;
  plantingDate: string;
  harvestDate: string;
  cropStatus: string;
  cropAlias: string;
  farmId: number;
  userId: number;
  cropRefId: number;
  cropCategories: string[];
  cropName: string;
  createdAt: string;
  updatedAt: string;
}

// UI에 표시될 데이터 형태
export interface CropUIData {
  id: number;
  name: string;
  imageUrl: string;
  plantedDate: string;
  harvestDate: string;
  cropStatus: string;
  growthDays: number;
  progress: number;
  categories: string[];
}

// CropCard UI 데이터 타입
export interface UICropCardData {
  id: number;
  name: string;
  imageSrc: string;
  plantedDate: string;
  progress: number;
}

// 작물 참조 API 응답 타입
export interface CropRefItem {
  id: number;
  categories: string[];
  cropName: string;
  sowingTime: string;
  growthPeriod: number;
  difficulty: number;
  visitCycle: number;
  imageUrl: string;
}
