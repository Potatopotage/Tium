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

  // '(' 문자가 없다면, 원래 이름을 그대로 반환합니다.
  return name;
};
