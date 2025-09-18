/**
 * 위도/경도를 기상청 격자 좌표로 변환

 * @param lat - 위도 (degree)
 * @param lon - 경도 (degree)
 * @returns { nx: number, ny: number } - 기상청 격자 좌표
 */
export const latLonToGrid = (
  lat: number,
  lon: number
): { nx: number; ny: number } => {
  // 기상청 공식 파라미터
  const RE = 6371.00877; // 지구 반경(km)
  const GRID = 5.0; // 격자 간격(km)
  const SLAT1 = 30.0; // 투영 위도1(degree)
  const SLAT2 = 60.0; // 투영 위도2(degree)
  const OLON = 126.0; // 기준점 경도(degree)
  const OLAT = 38.0; // 기준점 위도(degree)
  const XO = 43; // 기준점 X좌표(GRID)
  const YO = 136; // 기준점 Y좌표(GRID)

  const DEGRAD = Math.PI / 180.0;

  const re = RE / GRID;
  const slat1 = SLAT1 * DEGRAD;
  const slat2 = SLAT2 * DEGRAD;
  const olon = OLON * DEGRAD;
  const olat = OLAT * DEGRAD;

  const sn =
    Math.tan(Math.PI * 0.25 + slat2 * 0.5) /
    Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  const logSn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
  const sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  const sfPow = (Math.pow(sf, logSn) * Math.cos(slat1)) / logSn;
  const ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
  const roCalc = (re * sfPow) / Math.pow(ro, logSn);

  const ra = Math.tan(Math.PI * 0.25 + lat * DEGRAD * 0.5);
  const raCalc = (re * sfPow) / Math.pow(ra, logSn);
  let theta = lon * DEGRAD - olon;

  if (theta > Math.PI) theta -= 2.0 * Math.PI;
  if (theta < -Math.PI) theta += 2.0 * Math.PI;
  theta *= logSn;

  const x = Math.floor(raCalc * Math.sin(theta) + XO + 0.5);
  const y = Math.floor(roCalc - raCalc * Math.cos(theta) + YO + 0.5);

  console.log('🗺️ 좌표 변환 (기상청 공식):', {
    입력: { lat, lon },
    계산된좌표: { x, y },
    기준점: { XO, YO },
  });

  return { nx: x, ny: y };
};

/**
 * 추출
 * @param items - 기상청 API 응답의 items 배열
 * @param category - 추출할 카테고리 (TMP, POP, REH 등)
 * @param fcstDate - 예보일자 (YYYYMMDD)
 * @param fcstTime - 예보시각 (HHMM)
 * @returns {string | null} - 해당 카테고리의 값 또는 null
 */
export const getWeatherValue = (
  items: any[],
  category: string,
  fcstDate?: string,
  fcstTime?: string
): string | null => {
  let filteredItems = items.filter((item: any) => item.category === category);

  // 특정 날짜/시간이 지정된 경우 필터링
  if (fcstDate && fcstTime) {
    filteredItems = filteredItems.filter(
      (item: any) => item.fcstDate === fcstDate && item.fcstTime === fcstTime
    );
  }

  return filteredItems.length > 0 ? filteredItems[0].fcstValue : null;
};
