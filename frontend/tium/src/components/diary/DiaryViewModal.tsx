import { useState, useEffect } from 'react';
import { useDiaryDetail } from '../../hooks/diary/useDiaryDetail';
import { useDiary } from '../../hooks/diary/useDiary';
import DiaryDeleteModal from './DiaryDeleteModal';
import DiaryEditModal from './DiaryEditModal';

interface DiaryViewModalProps {
  cropId: number;
  diaryId: number;
  isOpen: boolean;
  onClose: () => void;
  onDiaryDeleted?: () => void;
  onDiaryUpdated?: () => void;
}

const DiaryViewModal = ({
  cropId,
  diaryId,
  isOpen,
  onClose,
  onDiaryDeleted,
  onDiaryUpdated,
}: DiaryViewModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { diary, isLoading } = useDiaryDetail({ cropId, diaryId, isOpen });
  const { deleteDiaryById } = useDiary();

  // 모달이 열릴 때 이미지 인덱스 초기화
  useEffect(() => {
    if (isOpen) {
      setCurrentImageIndex(0);
    }
  }, [isOpen]);

  // 이미지 네비게이션 함수
  const goToPreviousImage = () => {
    if (diary?.imageUrl && diary.imageUrl.length > 0) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? diary.imageUrl.length - 1 : prev - 1
      );
    }
  };

  const goToNextImage = () => {
    if (diary?.imageUrl && diary.imageUrl.length > 0) {
      setCurrentImageIndex((prev) =>
        prev === diary.imageUrl.length - 1 ? 0 : prev + 1
      );
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // 삭제 모달 열기
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  // 삭제 모달 닫기
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  // 수정 모달 열기
  const handleEditClick = () => {
    setIsEditModalOpen(true);
  };

  // 수정 모달 닫기
  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
  };

  // 수정 완료
  const handleEditSuccess = () => {
    onDiaryUpdated?.();
    setIsEditModalOpen(false);
    onClose(); // 메인 모달도 닫기
  };

  // 삭제 확인
  const handleConfirmDelete = async () => {
    const success = await deleteDiaryById(cropId, diaryId);
    if (success) {
      onDiaryDeleted?.();
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 px-4'>
      <div className='w-full max-w-md rounded-2xl bg-white shadow-xl'>
        {/* 헤더 */}
        <div className='flex items-center justify-between border-b border-gray-200 px-6 py-4'>
          <button
            onClick={onClose}
            className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-400 hover:text-gray-600'
          >
            <svg
              className='h-6 w-6 shrink-0'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
              />
            </svg>
          </button>
          <h2 className='text-lg font-semibold text-gray-800'>
            {diary ? formatDate(diary.createdAt) : '일지 보기'}
          </h2>
          <div className='w-8' /> {/* 헤더 균형을 위한 빈 공간 */}
        </div>

        {/* 로딩 상태 */}
        {isLoading && (
          <div className='flex items-center justify-center py-8'>
            <div className='h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-[#8ECC2C]'></div>
          </div>
        )}

        {/* 일지 내용 */}
        {!isLoading && diary && (
          <div className='px-6 py-4'>
            {/* 사진 영역 */}
            {diary.imageUrl && diary.imageUrl.length > 0 && (
              <div className='mb-4'>
                <div className='relative flex justify-center'>
                  <img
                    src={diary.imageUrl[currentImageIndex]}
                    alt={`일지 이미지 ${currentImageIndex + 1}`}
                    className='h-48 w-full max-w-sm rounded-lg bg-white object-contain'
                    onError={(e) => {
                      console.error(
                        '이미지 로딩 실패:',
                        diary.imageUrl[currentImageIndex]
                      );
                      e.currentTarget.style.display = 'none';
                    }}
                    onLoad={() => {
                      console.log(
                        '이미지 로딩 성공:',
                        diary.imageUrl[currentImageIndex]
                      );
                    }}
                  />

                  {/* 이미지가 여러 장일 때만 네비게이션 버튼 표시 */}
                  {diary.imageUrl.length > 1 && (
                    <>
                      {/* 이전 버튼 */}
                      <button
                        onClick={goToPreviousImage}
                        className='absolute left-2 top-1/2 -translate-y-1/2 transform rounded-full bg-black bg-opacity-50 p-2 text-white transition-all hover:bg-opacity-70'
                      >
                        <svg
                          className='h-4 w-4'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M15 19l-7-7 7-7'
                          />
                        </svg>
                      </button>

                      {/* 다음 버튼 */}
                      <button
                        onClick={goToNextImage}
                        className='absolute right-2 top-1/2 -translate-y-1/2 transform rounded-full bg-black bg-opacity-50 p-2 text-white transition-all hover:bg-opacity-70'
                      >
                        <svg
                          className='h-4 w-4'
                          fill='none'
                          stroke='currentColor'
                          viewBox='0 0 24 24'
                        >
                          <path
                            strokeLinecap='round'
                            strokeLinejoin='round'
                            strokeWidth={2}
                            d='M9 5l7 7-7 7'
                          />
                        </svg>
                      </button>
                    </>
                  )}
                </div>

                {/* 이미지 인디케이터 */}
                {diary.imageUrl.length > 1 && (
                  <div className='mt-3 flex justify-center space-x-1'>
                    {diary.imageUrl.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`inline-block h-2 w-2 shrink-0 appearance-none rounded-full border-0 p-0 transition-all ${
                          index === currentImageIndex
                            ? 'bg-[#8ECC2C]'
                            : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                        // style={{ width: '4px', height: '4px' }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 제목 입력 영역 */}
            <div className='mb-4'>
              <input
                type='text'
                value={diary.title}
                readOnly
                className='w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-800'
              />
            </div>

            {/* 텍스트 입력 영역 */}
            <div className='mb-1'>
              <textarea
                value={diary.content}
                readOnly
                className='w-full resize-none rounded-lg border border-gray-300 bg-gray-50 p-3 text-sm text-gray-800'
                rows={4}
              />
            </div>

            {/* 수정/삭제 버튼들 - 오른쪽 아래 */}
            <div className='flex justify-end gap-2'>
              {/* 수정 버튼 */}
              <button 
                onClick={handleEditClick}
                className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-400 hover:text-gray-600'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='lucide lucide-pencil-line-icon lucide-pencil-line shrink-0 bg-white'
                >
                  <path d='M13 21h8' />
                  <path d='m15 5 4 4' />
                  <path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z' />
                </svg>
              </button>

              {/* 삭제 버튼 */}
              <button 
                onClick={handleDeleteClick}
                className='flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-400 hover:text-gray-600'
              >
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='20'
                  height='20'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='lucide lucide-trash2-icon lucide-trash-2 shrink-0'
                >
                  <path d='M10 11v6' />
                  <path d='M14 11v6' />
                  <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' />
                  <path d='M3 6h18' />
                  <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* 일지가 없는 경우 */}
        {!isLoading && !diary && (
          <div className='flex items-center justify-center py-8'>
            <p className='text-gray-500'>일지를 불러올 수 없습니다.</p>
          </div>
        )}
      </div>

      {/* 삭제 확인 모달 */}
      <DiaryDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
      />

      {/* 수정 모달 */}
      <DiaryEditModal
        cropId={cropId}
        diaryId={diaryId}
        isOpen={isEditModalOpen}
        diary={diary}
        onClose={handleCloseEditModal}
        onSuccess={handleEditSuccess}
      />
    </div>
  );
};

export default DiaryViewModal;
