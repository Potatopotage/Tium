/**
 * 작물의 재배 기간과 현재 진행 상태를 계산합니다.
 * @param plantingDate - 심은 날짜 (YYYY-MM-DD 형식의 문자열)
 * @param harvestDate - 수확 예정 날짜 (YYYY-MM-DD 형식의 문자열)
 * @returns { growthDays: number, progress: number } - 자란 날짜와 진행률(%)
 */
export const calculateCropMetrics = (
  plantingDateStr: string,
  harvestDateStr: string
) => {
  const plantingDate = new Date(plantingDateStr);
  const harvestDate = new Date(harvestDateStr);
  const today = new Date();

  // 날짜 유효성 검사
  if (isNaN(plantingDate.getTime()) || isNaN(harvestDate.getTime())) {
    return { growthDays: 0, progress: 0 };
  }

  const totalDays =
    (harvestDate.getTime() - plantingDate.getTime()) / (1000 * 3600 * 24);

  const growthDays = Math.max(
    0,
    Math.floor((today.getTime() - plantingDate.getTime()) / (1000 * 3600 * 24))
  );

  const progress =
    totalDays > 0
      ? Math.min(100, Math.round((growthDays / totalDays) * 100))
      : 0;

  return { growthDays, progress };
};
