import { http, HttpResponse } from 'msw';
import { dummyFarms } from '../data/farms';
// import type { RegisterCropRequest } from '../types/crops';

interface RegisterCropRequest {
  cropNickname: string;
  cropStartedAt: string;
  cropEndedAt: string;
}

const dummyCropDetails = [
  {
    id: 1,
    plantingDate: '2025-08-01',
    harvestDate: '2025-11-30',
    cropAlias: '튼튼한 감자',
    farmId: 1,
    userId: 1,
    cropRefId: 1,
    cropCategory: '뿌리채소',
    cropSpecies: '감자',
  },
  {
    id: 2,
    plantingDate: '2025-09-01',
    harvestDate: '2025-12-31',
    cropAlias: '방울토마토',
    farmId: 1,
    userId: 1,
    cropRefId: 2,
    cropCategory: '열매채소',
    cropSpecies: '토마토',
  },
];

const dummyTasks = [
  {
    id: 1,
    plant_id: 1,
    date: '2025-09-15', // 2025년 38주차
    contents: JSON.stringify({
      contents: [
        { checked: true, text: '물 주기 (38주차)' },
        { checked: false, text: '영양제 주기 (38주차)' },
      ],
    }),
  },
  {
    id: 2,
    plant_id: 1,
    date: '2025-09-22', // 2025년 39주차
    contents: JSON.stringify({
      contents: [
        { checked: false, text: '잡초 제거 (39주차)' },
        { checked: false, text: '가지치기 (39주차)' },
      ],
    }),
  },
];

// 날짜를 'YYYY-WW' 형식으로 변환하는 헬퍼 함수
const getYearWeek = (date: Date): string => {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(
    ((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  );
  return `${d.getUTCFullYear()}-${String(weekNo).padStart(2, '0')}`;
};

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
  http.post('/api/farms/:farmId/crops', async ({ request }) => {
    const newCropData = (await request.json()) as RegisterCropRequest;
    if (
      !newCropData ||
      !newCropData.cropNickname ||
      !newCropData.cropStartedAt
    ) {
      return HttpResponse.json(
        { success: false, message: '필수 값이 누락되었습니다.' },
        { status: 400 }
      );
    }
    console.log('[MSW] 새 작물 등록:', newCropData);
    return HttpResponse.json(
      {
        success: true,
        message: '작물 등록이 완료되었습니다.',
        content: null,
      },
      { status: 201 }
    );
  }),

  // --- 작물 상세 정보 조회 핸들러 ---
  http.get('/api/farms/:farmId/crops/:cropId', ({ params }) => {
    const cropId = Number(params.cropId);
    const crop = dummyCropDetails.find((c) => c.id === cropId);

    if (!crop) {
      return HttpResponse.json(
        { success: false, message: '작물을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }
    console.log(`[MSW] 작물 상세 정보 조회 (id: ${cropId}):`, crop);
    return HttpResponse.json({
      success: true,
      message: '작물 상세 정보가 조회되었습니다.',
      content: crop,
    });
  }),

  // --- 작물별 할 일 목록 조회 핸들러 (주차별 필터링) ---
  http.get('/api/crops/:cropId/tasks', ({ request, params }) => {
    const url = new URL(request.url);
    const week = url.searchParams.get('week'); // ?week=YYYY-WW 값 가져오기

    console.log(
      `[MSW] 할 일 목록 조회 (cropId: ${params.cropId}, week: ${week})`
    );

    // week 파라미터가 없으면 빈 배열 반환
    if (!week) {
      return HttpResponse.json({
        success: true,
        message: '주차 정보가 없습니다.',
        content: [],
      });
    }

    // 해당 주차에 맞는 할 일만 필터링
    const filteredTasks = dummyTasks.filter((task) => {
      const taskWeek = getYearWeek(new Date(task.date));
      return taskWeek === week;
    });

    return HttpResponse.json({
      success: true,
      message: '할 일 목록 조회에 성공하였습니다.',
      content: filteredTasks,
    });
  }),
];
