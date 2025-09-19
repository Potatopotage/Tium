import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './DiaryCalendar.css';
import DiaryWriteModal, { type DiaryFormData } from './DiaryWriteModal';

const DiaryCalendar = () => {
  const [date] = useState<Date>(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleDiarySubmit = (data: DiaryFormData) => {
    console.log('일지 데이터:', data);
    // API 호출로 일지 데이터 저장하는 로직은 추후 구현(훅에 구현)
  };

  // + 버튼 클릭 이벤트
  useEffect(() => {
    const navigation = document.querySelector(
      '.cute-calendar .react-calendar__navigation'
    );
    if (navigation) {
      const handleClick = (e: Event) => {
        const mouseEvent = e as MouseEvent;
        const rect = navigation.getBoundingClientRect();
        const x = mouseEvent.clientX - rect.left;
        const y = mouseEvent.clientY - rect.top;

        if (x > rect.width - 60 && y < 60) {
          setIsModalOpen(true);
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
      <div className='cute-calendar-container'>
        <Calendar
          value={date}
          formatDay={(locale, date) => date.getDate().toString()}
          className='cute-calendar'
        />
      </div>

      {/* 일지 작성 폼 */}
      <DiaryWriteModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleDiarySubmit}
      />
    </>
  );
};

export default DiaryCalendar;
