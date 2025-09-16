// 작물 등록 요청 데이터 타입
export interface RegisterCropRequest {
  cropName: string;
  cropNickname: string;
  cropStartedAt: string;
  cropEndedAt: string;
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
  cropCategory: string;
  cropSpecies: string;
  createdAt: string;
  updatedAt: string;
}

// UI에 표시될 데이터 형태
export interface CropUIData {
  name: string;
  imageUrl: string;
  growthDays: number;
  progress: number;
}
