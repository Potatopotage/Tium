export interface Farm {
  id: number; // 농장 고유 키 (BIGINT, AUTO INCREMENT, NOT NULL)
  latitude: number; // 위도 (DECIMAL(10,6), NOT NULL)
  longitude: number; // 경도 (DECIMAL(10,6), NOT NULL)
  address?: string; // 주소(도로명주소) (VARCHAR(256), NULL)
  nickname?: string; // 별명(농장 별명) (VARCHAR(20), NULL)
  startDate: string; // 시작 날짜 (DATE, NOT NULL, DEFAULT NOW())
  endDate?: string; // 종료 날짜 (DATE, NULL)
  period?: number; // 기간 (INT, NULL)
  isMain?: boolean; // 메인 농장 여부 (BOOLEAN, NULL)
  userId: number; // 사용자 키 (BIGINT, NOT NULL, FK)
  visitCycle?: number; // 방문 주기 (TINYINT, NULL, DEFAULT 1)
  workers?: number; // 관리인원수 (TINYINT, NULL, DEFAULT 2)
}

// 카카오 키워드 장소 검색 API 타입 정의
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

export interface KakaoPlaceDocument {
  id: string;
  place_name: string;
  category_name: string;
  category_group_code: string;
  category_group_name: string;
  phone: string;
  address_name: string; // 전체 지번 주소
  road_address_name: string; // 전체 도로명 주소
  x: string; // 경도
  y: string; // 위도
  place_url: string;
  distance?: string; // 중심좌표까지의 거리 (미터)
}

// Create Farm Request payload
export interface CreateFarmRequest {
  latitude: number;
  longitude: number;
  address: string;
  nickname?: string;
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  isMain: boolean;
}

// 농장 목록 아이템 타입
export interface FarmListItem {
  id: number; // 농장 ID (long)
  latitude: number; // 위도 (decimal)
  longitude: number; // 경도 (decimal)
  address: string; // 주소
  nickname: string; // 농장 별명
  startDate: string; // 시작 날짜 (date)
  endDate: string; // 종료 날짜 (date)
  isMain: boolean; // 메인 농장 여부
}
