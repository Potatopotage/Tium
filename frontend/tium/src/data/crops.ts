// 카테고리 목록 정의
export const CROP_CATEGORIES = [
  '곡물류',
  '과일류',
  '국/찌개 재료',
  '나물류',
  '반찬 재료',
  '밥/죽/빵 재료',
  '뿌리채소',
  '샐러드',
  '쌈채소',
  '양념채소',
  '열매채소',
  '잎채소',
  '콩·두류',
] as const;

export type CropCategory = (typeof CROP_CATEGORIES)[number];
