/**
 * 작물 이름에서 괄호와 그 안의 내용을 제거합니다.
 * 예: "감자 (수미)" -> "감자"
 * @param name - 포맷할 작물 이름
 * @returns {string} 괄호가 제거된 작물 이름
 */
export const formatCropName = (name: string): string => {
  // 문자열에서 '(' 문자의 위치를 찾습니다.
  const parenthesisIndex = name.indexOf('(');

  // '(' 문자가 있다면, 그 앞부분까지만 잘라내고 양옆 공백을 제거하여 반환합니다.
  if (parenthesisIndex > -1) {
    return name.substring(0, parenthesisIndex).trim();
  }

  // 콤마도 자름
  return name.split(/[,(]/)[0].trim();
};

/**
 * 심은 날짜를 기준으로 특정 날짜가 몇 주차인지 계산합니다. (1주차부터 시작)
 * @param plantingDateStr - 심은 날짜 (YYYY-MM-DD 형식의 문자열)
 * @param currentDate - 기준이 되는 현재 날짜
 * @returns {number} 재배 주차 (예: 1, 2, 3...)
 */
export const getWeekSincePlanted = (
  plantingDateStr: string,
  currentDate: Date
): number => {
  // YYYY-MM-DD 또는 YYYY-MM-DDTHH:mm:ss 형태를 안전하게 로컬 날짜로 파싱
  const isoDateOnly = plantingDateStr.slice(0, 10);
  const [yearStr, monthStr, dayStr] = isoDateOnly.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr) - 1; // 0-based
  const day = Number(dayStr);

  const plantingLocal = new Date(year, month, day); // 로컬 자정
  const currentLocal = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate()
  );

  const diffTime = currentLocal.getTime() - plantingLocal.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const weekNumber = Math.floor(diffDays / 7) + 1;

  // 서버 유효성(최소 1주차)에 맞춰 보정
  return Math.max(1, weekNumber);
};

/**
 * 심은 날짜를 기준으로 현재 날짜가 재배 몇 주차인지 계산하여 문자열로 반환합니다.
 * (예: "재배 3주차")
 * @param plantingDateStr - 심은 날짜 (YYYY-MM-DD 형식의 문자열)
 * @param currentDate - 기준이 되는 현재 날짜
 * @returns {string} "재배 Y주차" 또는 "재배 시작 전" 형태의 문자열
 */
export const getWeekOfMonthString = (
  plantingDateStr: string,
  currentDate: Date
): string => {
  const weekNumber = getWeekSincePlanted(plantingDateStr, currentDate);

  if (weekNumber <= 0) {
    return `재배 시작 전`;
  }
  return `재배 ${weekNumber}주차`;
};
