import { http, HttpResponse } from 'msw';
import { dummyFarms } from '../data/farms';

// 1. 요청 본문의 데이터 타입을 정의합니다.
interface RegisterCropRequest {
  cropName: string;
  cropNickname: string;
  cropStartedAt: string;
  cropEndedAt: string;
}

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
      const userFarms = dummyFarms.filter(
        (farm) => farm.userId === Number(userId)
      );
      return HttpResponse.json(userFarms);
    }

    return HttpResponse.json([]);
  }),

  // --- 내 작물 추가(등록) API 핸들러 ---
  http.post('/api/farms/:farmId/crops', async ({ request, params }) => {
    const { farmId } = params;

    const newCropData = (await request.json()) as RegisterCropRequest;

    console.log(`[MSW] 농장 ID(${farmId})에 새 작물 등록 시도:`, newCropData);

    if (
      !newCropData ||
      !newCropData.cropNickname ||
      !newCropData.cropStartedAt ||
      !newCropData.cropEndedAt
    ) {
      return HttpResponse.json(
        {
          isSuccess: false,
          message: 'C002',
          content: '작물 등록에 필요한 정보가 부족합니다.',
        },
        { status: 400 }
      );
    }

    return HttpResponse.json(
      {
        isSuccess: true,
        message: '작물 등록이 완료되었습니다.',
        content: null,
      },
      { status: 201 }
    );
  }),
];
