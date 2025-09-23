export interface User {
  id: number; // 키 (BIGINT, AUTO INCREMENT, NOT NULL, PRIMARY KEY)
  email: string; // 이메일 (VARCHAR(128), NOT NULL, DEFAULT "")
  password?: string; // 비밀번호 (VARCHAR(128), NULL)
  age?: number; // 나이 (TINYINT, NULL)
  address?: string; // 주소 (VARCHAR(256), NULL)
  gender?: string; // 성별 (VARCHAR(4), NULL)
  nickname?: string; // 닉네임 (VARCHAR(256), NULL)
}

// 마이페이지 프로필 조회 응답의 content 타입
export interface MyProfileContent {
  email: string;
  nickname: string;
  age: number;
  gender: 'M' | 'F' | string;
  address: string;
}

// 프로필 수정 요청 타입
export interface ModifyProfileRequest {
  nickname: string;
  age?: number | null;
  gender: 'M' | 'F';
  address?: string | null;
}