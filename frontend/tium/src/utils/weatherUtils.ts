/**
 * 위도/경도를 기상청 격자 좌표로 변환합니다.
 * 기상청은 Lambert Conformal Conic 투영법을 사용하는 격자 좌표계를 사용합니다.
 * @param lat - 위도 (degree)
 * @param lon - 경도 (degree)
 * @returns { nx: number, ny: number } - 기상청 격자 좌표
 */
export const latLonToGrid = (lat: number, lon: number): { nx: number; ny: number } => {
  const RE = 6371.00877; // 지구 반경(km)
  const GRID = 5.0; // 격자 간격(km)
  const SLAT1 = 30.0; // 투영 위도1(degree)
  const SLAT2 = 60.0; // 투영 위도2(degree)
  const OLON = 126.0; // 기준점 경도(degree)
  const OLAT = 38.0; // 기준점 위도(degree)
  const XO = 43; // 기준점 X좌표(GRID)
  const YO = 136; // 기준점 Y좌표(GRID)

  const DEGRAD = Math.PI / 180.0;
  const RADDEG = 180.0 / Math.PI;

  const re = RE / GRID;
  const slat1 = SLAT1 * DEGRAD;
  const slat2 = SLAT2 * DEGRAD;
  const olon = OLON * DEGRAD;
  const olat = OLAT * DEGRAD;

  let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
  let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
  sf = Math.pow(sf, sn) * Math.cos(slat1) / sn;
  let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
  ro = re * sf / Math.pow(ro, sn);

  const ra = Math.tan(Math.PI * 0.25 + lat * DEGRAD * 0.5);
  const theta = lon * DEGRAD - olon;

  const x = Math.floor(ra * Math.sin(theta) + XO + 0.5);
  const y = Math.floor(ro - ra * Math.cos(theta) + YO + 0.5);

  return { nx: x, ny: y };
};

/**
 * 현재 시간을 기준으로 기상청 단기예보 API 호출 가능한 base_date와 base_time을 반환합니다.
 * 단기예보는 매일 02:00, 05:00, 08:00, 11:00, 14:00, 17:00, 20:00, 23:00에 발표됩니다.
 * @returns { baseDate: string, baseTime: string } - YYYYMMDD, HHMM 형식
 */
export const getCurrentWeatherTime = (): { baseDate: string; baseTime: string } => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const date = String(now.getDate()).padStart(2, '0');
  const currentHour = now.getHours();
  
  // 단기예보 발표 시간: 02, 05, 08, 11, 14, 17, 20, 23시
  const forecastTimes = [2, 5, 8, 11, 14, 17, 20, 23];
  
  // 현재 시간보다 작거나 같은 가장 최근 발표 시간 찾기
  let targetHour = 23; // 기본값 (전날 23시)
  let targetDate = new Date(now);
  
  for (let i = forecastTimes.length - 1; i >= 0; i--) {
    if (currentHour >= forecastTimes[i]) {
      targetHour = forecastTimes[i];
      targetDate = now;
      break;
    }
  }
  
  // 현재 시간이 02시 이전이면 전날 23시 발표 사용
  if (currentHour < 2) {
    targetHour = 23;
    targetDate = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  }

  const baseDate = targetDate.toISOString().slice(0, 10).replace(/-/g, '');
  const baseTime = targetHour.toString().padStart(2, '0') + '00';

  console.log('🕐 시간 계산:', {
    현재시간: now.toLocaleString(),
    현재시: currentHour,
    선택된발표시간: targetHour,
    선택된날짜: targetDate.toLocaleDateString(),
    baseDate,
    baseTime
  });

  return { baseDate, baseTime };
};

/**
 * 기상청 단기예보 API 응답에서 카테고리별 값을 추출합니다.
 * @param items - 기상청 API 응답의 items 배열
 * @param category - 추출할 카테고리 (TMP, POP, REH 등)
 * @param fcstDate - 예보일자 (YYYYMMDD)
 * @param fcstTime - 예보시각 (HHMM)
 * @returns {string | null} - 해당 카테고리의 값 또는 null
 */
export const getWeatherValue = (items: any[], category: string, fcstDate?: string, fcstTime?: string): string | null => {
  let filteredItems = items.filter((item: any) => item.category === category);
  
  // 특정 날짜/시간이 지정된 경우 필터링
  if (fcstDate && fcstTime) {
    filteredItems = filteredItems.filter((item: any) => 
      item.fcstDate === fcstDate && item.fcstTime === fcstTime
    );
  }
  
  return filteredItems.length > 0 ? filteredItems[0].fcstValue : null;
};
