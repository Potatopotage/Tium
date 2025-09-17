/**
 * 주어진 날짜가 그 달의 몇 번째 주인지 계산하여 문자열로 반환합니다.
 * (예: 2025년 9월 15일 -> "9월 셋째주")
 * @param date - 계산할 날짜 객체
 * @returns {string} "X월 Y째주" 형태의 문자열
 */
export const getWeekOfMonthString = (date: Date): string => {
  const month = date.getMonth() + 1; // getMonth()는 0부터 시작하므로 +1
  const dayOfMonth = date.getDate();

  // 날짜를 7로 나누고 올림하여 주차를 계산 (1일~7일 -> 1주차)
  const weekOfMonth = Math.ceil(dayOfMonth / 7);

  // 주차를 한글로 변환
  const weekNumberInKorean = ['첫', '둘', '셋', '넷', '다섯'];
  const koreanWeek = weekNumberInKorean[weekOfMonth - 1] || weekOfMonth;

  return `${month}월 ${koreanWeek}째주`;
};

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
