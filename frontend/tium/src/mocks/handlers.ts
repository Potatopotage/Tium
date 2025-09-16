import { http, HttpResponse } from 'msw';
import { dummyFarms } from '../data/farms';
import type { RegisterCropRequest } from '../types/crops';

// 작물 상세 정보 임시 데이터
const dummyCropDetail = {
  id: 1,
  plantingDate: '2025-08-01',
  harvestDate: '2025-11-30',
  cropStatus: 'PROGRESS',
  cropAlias: '튼튼한 감자',
  farmId: 1,
  userId: 1,
  cropRefId: 1,
  cropCategory: '뿌리채소',
  cropSpecies: '감자',
  createdAt: '2025-08-01T10:00:00',
  updatedAt: '2025-09-15T10:00:00',
};

// 작물별 할 일 목록 임시 데이터
const dummyTasks = [
  {
    id: 1,
    plant_id: 1,
    date: '2025-09-15',
    // API 명세대로 contents는 JSON 형태의 문자열이어야 합니다.
    contents: JSON.stringify({
      contents: [
        { checked: true, text: '물 주기' },
        { checked: false, text: '영양제 주기' },
      ],
    }),
  },
  {
    id: 2,
    plant_id: 1,
    date: '2025-09-22',
    contents: JSON.stringify({
      contents: [
        { checked: false, text: '잡초 제거' },
        { checked: false, text: '가지치기' },
      ],
    }),
  },
];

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

  // --- [신규] 작물 상세 정보 조회 API 핸들러 (getCropDetail) ---
  http.get('/api/farms/:farmId/crops/:cropId', ({ params }) => {
    const { farmId, cropId } = params;
    console.log(
      `[MSW] 작물 상세 정보 조회: farmId=${farmId}, cropId=${cropId}`
    );

    // 성공 응답 반환
    return HttpResponse.json({
      isSuccess: true,
      message: '작물 상세 정보가 조회되었습니다.',
      content: dummyCropDetail,
    });
  }),

  // --- [신규] 작물별 할 일 목록 조회 API 핸들러 (getTaskList) ---
  http.get('/api/crops/:cropId/tasks', ({ params }) => {
    const { cropId } = params;
    console.log(`[MSW] 할 일 목록 조회: cropId=${cropId}`);

    // 성공 응답 반환
    return HttpResponse.json({
      isSuccess: true,
      message: '할 일 목록 조회에 성공하였습니다.',
      content: dummyTasks,
    });
  }),
];
