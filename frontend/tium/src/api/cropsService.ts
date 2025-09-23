import apiClient from './axiosInstance';
import type { ApiResponse } from '../types/api';
import type {
  RegisterCropRequest,
  CropDetailData,
  CropRefItem,
} from '../types/crops';
import type { SurveyAnswers, SurveyResultContent } from '../types/survey';

// 작물 등록 API 함수
export const registerCrop = async (
  farmId: number,
  data: RegisterCropRequest
): Promise<ApiResponse<null>> => {
  const response = await apiClient.post<ApiResponse<null>>(
    `/farms/${farmId}/crops`,
    data
  );
  return response.data;
};

// 특정 농장의 내 작물 목록 확인 API 함수
export const getCropList = async (
  farmId: number
): Promise<ApiResponse<CropDetailData[]>> => {
  const response = await apiClient.get<ApiResponse<CropDetailData[]>>(
    `/farms/${farmId}/crops`
  );
  return response.data;
};

// 내 작물 상세 조회 API 함수
export const getCropDetail = async (
  farmId: number,
  cropId: number
): Promise<ApiResponse<CropDetailData>> => {
  const response = await apiClient.get<ApiResponse<CropDetailData>>(
    `/farms/${farmId}/crops/${cropId}`
  );
  return response.data;
};

// 심을 작물 추천
export const recommendCrop = async (
  farmId: number,
  data: SurveyAnswers
): Promise<ApiResponse<SurveyResultContent>> => {
  const response = await apiClient.post<ApiResponse<SurveyResultContent>>(
    `/farms/${farmId}/crop-recom`,
    data
  );
  return response.data;
};

// 작물 참조 목록 조회 API 함수
export const getCropRefs = async (): Promise<ApiResponse<CropRefItem[]>> => {
  const response =
    await apiClient.get<ApiResponse<CropRefItem[]>>('/crop-refs');
  return response.data;
};

/**
 * 촬영된 작물 이미지를 서버로 전송하여 병해충을 분석합니다.
 * @param farmId 농장 ID
 * @param cropId 작물 ID
 * @param imageDataUrl 캡처된 이미지의 Base64 데이터 URL
 */
/**
 * Base64 데이터 URL을 File 객체로 변환하는 헬퍼 함수
 * @param dataUrl 변환할 Base64 데이터 URL
 * @param filename 생성할 파일의 이름
 */
const dataURLtoFile = (dataUrl: string, filename: string): File => {
  const arr = dataUrl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  if (!mimeMatch) {
    throw new Error('Invalid data URL');
  }
  const mime = mimeMatch[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
};

interface DiagnosisResult {
  result: string;
}

export const analyzeCropImage = async (
  farmId: number,
  cropId: number,
  imageDataUrl: string
): Promise<ApiResponse<DiagnosisResult>> => {
  // 1. FormData 객체 생성
  const formData = new FormData();

  // 2. 데이터 URL을 File 객체로 변환
  const imageFile = dataURLtoFile(imageDataUrl, 'diagnosis.png');

  // 3. FormData에 파일 추가
  // ❗️ 중요: 'image'라는 key는 백엔드 서버에서 받는 이름과 반드시 일치해야 합니다.
  formData.append('image', imageFile);

  // 4. POST 요청 전송
  const response = await apiClient.post<ApiResponse<DiagnosisResult>>(
    `/farms/${farmId}/crops/${cropId}/sickness`,
    formData,
    {
      headers: {
        // FormData를 보낼 때는 Content-Type을 'multipart/form-data'로 설정해야 합니다.
        // Axios는 FormData를 감지하면 자동으로 이 헤더를 설정해 줍니다.
        'Content-Type': 'multipart/form-data',
      },
    }
  );

  return response.data;
};
