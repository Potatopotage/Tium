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
