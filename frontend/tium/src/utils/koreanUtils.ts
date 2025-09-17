/**
 * 주어진 단어의 마지막 글자 받침 유무에 따라 '이' 또는 '가'를 반환합니다.
 * @param word - 검사할 단어 (예: "감자", "당근")
 * @returns {string} 받침이 있으면 '이', 없으면 '가'
 */
export const getParticleIga = (word: string): string => {
  if (typeof word !== 'string' || word.length === 0) {
    return '가';
  }

  const lastChar = word[word.length - 1];
  const lastCharCode = lastChar.charCodeAt(0);

  // 마지막 글자가 한글 범위(가-힣)에 있는지 확인
  if (lastCharCode < 0xac00 || lastCharCode > 0xd7a3) {
    return '가'; // 한글이 아니면 '가' 반환
  }

  // 한글 유니코드에서 받침(종성)이 있는지 확인
  // (charCode - 0xAC00) % 28 의 값이 0이 아니면 받침이 있음
  const hasJongseong = (lastCharCode - 0xac00) % 28 > 0;

  return hasJongseong ? '이' : '가';
};
