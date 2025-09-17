import React, { useState } from 'react';

interface FarmData {
  nickname: string;
  address: string;
  isMain: boolean;
}

interface FarmUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmData: FarmData;
}

function FarmUpdateModal({ isOpen, onClose, farmData }: FarmUpdateModalProps) {
  // 폼 입력 상태 관리(현재 데이터 기본값)
  const [formData, setFormData] = useState({
    nickname: farmData.nickname,
    address: farmData.address,
    isMain: farmData.isMain,
  });

  // 입력 핸들러
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // 업데이트 로직 추후 구현
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('농장 정보 업데이트:', formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4'
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className='w-full max-w-md rounded-lg bg-white p-6 shadow-lg'
        role='dialog'
        aria-modal='true'
        aria-labelledby='modal-title'
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            onClose();
          }
        }}
      >
        <div className='mb-4 flex items-center justify-between'>
          <h2 id='modal-title' className='text-xl font-bold text-gray-800'>
            농장 정보 수정
          </h2>
        </div>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label
              htmlFor='nickname'
              className='mb-1 block text-sm font-medium text-gray-700'
            >
              농장 이름
            </label>
            <input
              type='text'
              id='nickname'
              name='nickname'
              value={formData.nickname}
              onChange={handleInputChange}
              className='w-full rounded-md border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500'
              placeholder='농장 이름을 입력하세요'
            />
          </div>

          <div>
            <label
              htmlFor='address'
              className='mb-1 block text-sm font-medium text-gray-700'
            >
              주소
            </label>
            <input
              type='text'
              id='address'
              name='address'
              value={formData.address}
              onChange={handleInputChange}
              className='w-full rounded-md border border-gray-300 px-3 py-2 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500'
              placeholder='주소를 입력하세요'
            />
          </div>

          <div className='flex items-center'>
            <input
              type='checkbox'
              id='isMain'
              name='isMain'
              checked={formData.isMain}
              onChange={handleInputChange}
              className='h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500'
            />
            <label
              htmlFor='isMain'
              className='ml-2 block text-sm text-gray-700'
            >
              대표 농장으로 설정
            </label>
          </div>

          <div className='flex gap-3 pt-4'>
            <button
              type='button'
              onClick={onClose}
              className='flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500'
            >
              취소
            </button>
            <button
              type='submit'
              className='flex-1 rounded-md bg-green-600 px-4 py-2 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500'
            >
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FarmUpdateModal;
