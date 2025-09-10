import { http, HttpResponse } from 'msw';
import { dummyFarms } from '../data/farms';

export const handlers = [
  // 예시
  // 요청을 보낼 주소 설정
  http.get('https://api.example.com/user', () => {
    // 응답 설정
    return HttpResponse.json({
      id: 'abc-123',
      firstName: 'John',
      lastName: 'Maverick',
    });
  }),

  // 사용자별 농장 목록 조회 API
  http.get('/api/farms', ({ request }) => {
    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');

    if (userId) {
      const userFarms = dummyFarms.filter((farm) => farm.userId === Number(userId));
      return HttpResponse.json(userFarms);
    }

    return HttpResponse.json([]);
  }),
];
