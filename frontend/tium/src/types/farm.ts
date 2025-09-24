// 카카오 로컬 API 응답 타입
export interface KakaoPlaceResponse {
  meta: {
    total_count: number;
    pageable_count: number;
    is_end: boolean;
    same_name?: {
      region: string[];
      keyword: string;
      selected_region: string;
    };
  };
  documents: KakaoPlaceDocument[];
}

// 카카오 로컬 API document 응답 타입
export interface KakaoPlaceDocument {
  id: string;
  place_name: string;
  category_name: string;
  category_group_code: string;
  category_group_name: string;
  phone: string;
  address_name: string; // 지번 주소
  road_address_name: string; // 도로명 주소
  x: string; // 경도
  y: string; // 위도
  place_url: string;
  distance?: string;
}

// 농장 생성 요청 타입
export interface CreateFarmRequest {
  latitude: number;
  longitude: number;
  address: string;
  nickname?: string;
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  isMain: boolean;
}

// 농장 수정 요청 타입 (위도/경도는 기존 값 그대로 포함)
export interface UpdateFarmRequest {
  latitude: number;
  longitude: number;
  address: string;
  nickname: string;
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
}

// 농장 목록 조회 응답 타입
export interface FarmListItem {
  id: number;
  latitude: number;
  longitude: number;
  address: string;
  nickname: string;
  startDate: string;
  endDate: string;
  isMain: boolean;
}

// 농장 상세 조회 응답 타입
export interface GetFarmItem {
  id: number;
  latitude: number;
  longitude: number;
  address: string;
  nickname: string;
  startDate: string;
  endDate: string;
  isMain: boolean;
  userID: number;
}

// 날씨 정보 응답 타입
export interface WeatherData {
  temperature: number | null;
  precipitation: number | null; // 강수량 (PCP)
  humidity: number | null; // 습도 (REH)
  windSpeed: number | null; // 풍속 (WSD)
  windDirection: number | null; // 풍향 (VEC)
  precipitationProbability: number | null; // 강수확률 (POP)
  skyCondition: string | null; // 하늘상태 (SKY)
  precipitationType: string | null; // 강수형태 (PTY)
  baseDate: string;
  baseTime: string;
  forecastDate: string; // 예보일자
  forecastTime: string; // 예보시각
}
