import { useMemo, useEffect } from 'react';
import type { DiaryDetailResponse } from '../../types/diary';
import { useDiaryEdit } from '../../hooks/diary/useDiary';

interface DiaryEditModalProps {
  cropId: number;
  diaryId: number;
  isOpen: boolean;
  diary: DiaryDetailResponse | null;
  onClose: () => void;
  onSuccess: () => void;
}

const DiaryEditModal = ({
  cropId,
  diaryId,
  isOpen,
  diary,
  onClose,
  onSuccess,
}: DiaryEditModalProps) => {
  const {
    formData,
    selectedImages,
    isLoading,
    updateFormData,
    handleImageChange,
    removeImage,
    handleSubmit,
    resetForm,
  } = useDiaryEdit(cropId, diaryId, diary, isOpen, onSuccess, onClose);

  // 미리보기 blob URL 생성
  const imageBlobUrls = useMemo(() => {
    return selectedImages.map((file) => URL.createObjectURL(file));
  }, [selectedImages]);

  // 컴포넌트 언마운트 시 blob URL 정리
  useEffect(() => {
    return () => {
      imageBlobUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [imageBlobUrls]);

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 px-4'>
      <div className='w-full max-w-md rounded-2xl bg-white shadow-xl'>
        {/* 헤더 */}
        <div className='flex items-center justify-between border-b border-gray-200 px-6 py-4'>
          <button
            onClick={handleClose}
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
          <h2 className='text-lg font-semibold text-gray-800'>일지 수정</h2>
          <span
            onClick={
              isLoading || !(formData.title.trim() && formData.content.trim())
                ? undefined
                : handleSubmit
            }
            className={`cursor-pointer text-sm font-medium ${
              isLoading
                ? 'cursor-not-allowed text-gray-400'
                : formData.title.trim() && formData.content.trim()
                  ? 'text-[#8ECC2C] hover:text-[#7CBF2A]'
                  : 'cursor-not-allowed text-gray-400'
            }`}
          >
            {isLoading ? '수정 중...' : '완료'}
          </span>
        </div>

        {/* 사진 추가 영역 */}
        <div className='px-6 py-4'>
          <div className='relative'>
            <input
              type='file'
              accept='image/*'
              multiple
              onChange={handleImageChange}
              className='absolute inset-0 h-full w-full cursor-pointer opacity-0'
            />
            <div
              className='flex h-32 w-full cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100'
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.currentTarget.click();
                }
              }}
              tabIndex={0}
              role='button'
            >
              <div className='text-center'>
                <svg
                  className='mx-auto h-8 w-8 text-gray-400'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z'
                  />
                  <path
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth={2}
                    d='M15 13a3 3 0 11-6 0 3 3 0 016 0z'
                  />
                </svg>
                <p className='mt-2 text-sm text-gray-500'>사진 추가하기</p>
              </div>
            </div>
          </div>

          {/* 선택된 이미지 미리보기 */}
          {selectedImages.length > 0 && (
            <div className='mt-3'>
              <div className='flex flex-wrap gap-2'>
                {selectedImages.map((file, index) => (
                  <div key={`${file.name}-${index}`} className='relative'>
                    <img
                      src={imageBlobUrls[index]}
                      alt={`미리보기 ${index + 1}`}
                      className='h-16 w-16 rounded-lg object-cover'
                    />
                    <svg
                      onClick={() => removeImage(index)}
                      xmlns='http://www.w3.org/2000/svg'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='#ef4444'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className='absolute -right-1 -top-1 h-4 w-4 shrink-0 cursor-pointer'
                    >
                      <path d='M10 11v6' />
                      <path d='M14 11v6' />
                      <path d='M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6' />
                      <path d='M3 6h18' />
                      <path d='M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2' />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 제목 입력 영역 */}
        <div className='px-6 py-4'>
          <input
            type='text'
            value={formData.title}
            onChange={(e) => updateFormData({ title: e.target.value })}
            placeholder='제목을 입력해주세요'
            className='w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-[#8ECC2C] focus:outline-none'
            maxLength={100}
          />
          <div className='mt-1 text-right text-xs text-gray-400'>
            {formData.title.length}/100
          </div>
        </div>

        {/* 텍스트 입력 영역 */}
        <div className='px-6 pb-6'>
          <textarea
            value={formData.content}
            onChange={(e) => updateFormData({ content: e.target.value })}
            placeholder='농장에 대한 소감을 작성해주세요'
            className='w-full resize-none rounded-lg border border-gray-300 p-3 text-sm focus:border-[#8ECC2C] focus:outline-none'
            rows={4}
            maxLength={1000}
          />
          <div className='mt-1 text-right text-xs text-gray-400'>
            {formData.content.length}/1000
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiaryEditModal;
