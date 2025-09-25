import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './DiaryCalendar.css';
import DiaryWriteModal from './DiaryWriteModal';
import DiaryViewModal from './DiaryViewModal';
import DiaryDuplicateConfirmModal from './DiaryDuplicateConfirmModal';
import type { DiaryFormData, DiaryResponse } from '../../types/diary';
import { getDiaryList } from '../../api/diaryService';
import { useToast } from '../../hooks/common/useToast';
import { useDiaryDuplicate } from '../../hooks/diary/useDiary';

interface DiaryCalendarProps {
  cropId: number;
}

const DiaryCalendar = ({ cropId }: DiaryCalendarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [initialDiaryData, setInitialDiaryData] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedDiaryId, setSelectedDiaryId] = useState<number | null>(null);
  const [diaries, setDiaries] = useState<DiaryResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDuplicateModalOpen, setIsDuplicateModalOpen] = useState(false);
  const [existingDiary, setExistingDiary] = useState<DiaryResponse | null>(
    null
  );
  const { showError } = useToast();
  const { checkTodayDiary, handleDeleteAndContinue } = useDiaryDuplicate();

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleViewModalClose = () => {
    setIsViewModalOpen(false);
    setSelectedDiaryId(null);
  };

  const handleDiarySubmit = (data: DiaryFormData) => {
    console.log('일지 데이터:', data);
    fetchDiaries();
  };

  const handleCloseDuplicateModal = () => {
    setIsDuplicateModalOpen(false);
    setExistingDiary(null);
  };

  const handleConfirmDelete = async () => {
    if (existingDiary) {
      await handleDeleteAndContinue(cropId, existingDiary.id, () => {
        fetchDiaries();
        setIsDuplicateModalOpen(false);
        setExistingDiary(null);
        setIsModalOpen(true);
      });
    }
  };

  // 일지가 있는 날짜만 클릭 시 보기 모달 열기
  const handleDateClick = (clickedDate: Date) => {
    const year = clickedDate.getFullYear();
    const month = String(clickedDate.getMonth() + 1).padStart(2, '0');
    const day = String(clickedDate.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    const diaryOnDate = diaries.find((diary) => {
      const diaryDateString = diary.createdAt.split('T')[0];
      return diaryDateString === dateString;
    });

    if (diaryOnDate) {
      setSelectedDiaryId(diaryOnDate.id);
      setIsViewModalOpen(true);
    }
  };

  // 일지 목록 조회
  const fetchDiaries = async () => {
    try {
      setIsLoading(true);
      const response = await getDiaryList(cropId);
      console.log('일지 조회 응답:', response);
      if (response.success) {
        console.log('일지 목록:', response.content.diaries);
        setDiaries(response.content.diaries);
      } else {
        console.log('일지 조회 실패:', response.message);
        showError('일지 목록을 불러오는데 실패했습니다.');
      }
    } catch (error) {
      console.error('일지 목록 조회 실패:', error);
      showError('일지 목록을 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // 컴포넌트 마운트 시 일지 목록 조회
  useEffect(() => {
    fetchDiaries();
  }, [cropId]);

  // 페이지 로드 시 location.state를 확인하는 useEffect 추가
  useEffect(() => {
    // 다른 페이지에서 '모달 열기' 신호를 보냈는지 확인
    if (location.state?.openDiaryModal) {
      setInitialDiaryData({
        title: location.state.initialTitle || '진단 결과',
        content: location.state.initialContent || '',
        images: [],
        initialImage: location.state.initialImage,
      });
      setIsModalOpen(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate]);

  // 일지가 있는 날짜인지 확인하는 함수
  const hasDiaryOnDate = (date: Date) => {
    // 로컬 시간대로 날짜 문자열 생성
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    const hasDiary = diaries.some((diary) => {
      const diaryDateString = diary.createdAt.split('T')[0];
      return diaryDateString === dateString;
    });

    return hasDiary;
  };

  // 날짜 타일 클래스명 커스터마이징
  const tileClassName = ({ date, view }: { date: Date; view: string }) => {
    const hasDiary = hasDiaryOnDate(date);

    if (view === 'month' && hasDiary) {
      return 'has-diary';
    }
    return '';
  };

  // + 버튼 클릭 이벤트
  useEffect(() => {
    const navigation = document.querySelector(
      '.cute-calendar .react-calendar__navigation'
    );
    if (navigation) {
      const handleClick = async (e: Event) => {
        const mouseEvent = e as MouseEvent;
        const rect = navigation.getBoundingClientRect();
        const x = mouseEvent.clientX - rect.left;
        const y = mouseEvent.clientY - rect.top;

        if (x > rect.width - 60 && y < 60) {
          // 오늘 날짜의 일지 중복 체크
          const existingDiary = await checkTodayDiary(cropId);
          if (existingDiary) {
            setExistingDiary(existingDiary);
            setIsDuplicateModalOpen(true);
          } else {
            setIsModalOpen(true);
          }
        }
      };

      navigation.addEventListener('click', handleClick);

      return () => {
        navigation.removeEventListener('click', handleClick);
      };
    }
  }, []);

  return (
    <>
      <div className='cute-calendar-container' aria-busy={isLoading}>
        <Calendar
          formatDay={(_locale, date) => date.getDate().toString()}
          className='cute-calendar'
          tileClassName={tileClassName}
          onClickDay={handleDateClick}
        />
      </div>

      {/* 일지 작성 폼 */}
      <DiaryWriteModal
        cropId={cropId}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleDiarySubmit}
        initialData={initialDiaryData}
      />

      {/* 일지 조회 모달 */}
      {selectedDiaryId && (
        <DiaryViewModal
          cropId={cropId}
          diaryId={selectedDiaryId}
          isOpen={isViewModalOpen}
          onClose={handleViewModalClose}
          onDiaryUpdated={fetchDiaries}
          onDiaryDeleted={fetchDiaries}
        />
      )}

      {/* 중복 확인 모달 */}
      <DiaryDuplicateConfirmModal
        isOpen={isDuplicateModalOpen}
        onClose={handleCloseDuplicateModal}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
};

export default DiaryCalendar;
