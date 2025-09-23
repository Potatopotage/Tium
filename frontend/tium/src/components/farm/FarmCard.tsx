import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import FarmUpdateModal from './FarmUpdateModal';
import FarmDeleteModal from './FarmDeleteModal';

interface FarmCardProps {
  readonly id: number;
  readonly nickname: string;
  readonly address: string;
  readonly isMain: boolean;
}

function FarmCard({
  id,
  nickname = '농장 이름',
  isMain = false,
  address = '주소',
}: FarmCardProps) {
  // 모달 상태 관리
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const navigate = useNavigate();

  // 업데이트 모달 열기
  const handleEditClick = () => {
    setIsUpdateModalOpen(true);
  };

  // 업데이트 모달 닫기
  const handleCloseUpdateModal = () => {
    setIsUpdateModalOpen(false);
  };

  // 삭제 확인 모달 열기
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  // 삭제 확인 모달 닫기
  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = () => {
    console.log('농장 삭제:', nickname);
    // 실제 삭제 API 호출 로직 구현 예정
  };

  const handleSelectFarm = () => {
    // 해당 농장 ID 쿼리 Url 생성 후 이동
    navigate(`/?farmId=${id}`);
  };

  return (
    <>
      <div
        className='flex items-center justify-between rounded-lg border border-gray-300 bg-white p-4'
        onClick={handleSelectFarm}
        role='button'
        tabIndex={0}
      >
        <div className='flex-1'>
          <div className='mb-1 flex items-center gap-2'>
            <h3 className='text-lg font-bold text-gray-800'>{nickname}</h3>
            {isMain && (
              <span className='mb-0.5 flex rounded-full bg-green-500 px-2 py-1 pt-1.5 text-xs text-white'>
                대표
              </span>
            )}
          </div>
          <p className='text-sm text-gray-600'>{address}</p>
        </div>

        <div className='flex items-center gap-2'>
          {/* 편집 아이콘 */}
          <button
            className='bg-white p-2 text-gray-500 hover:text-gray-700'
            onClick={(e) => {
              e.stopPropagation();
              handleEditClick();
            }}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='lucide lucide-pencil-line-icon lucide-pencil-line'
            >
              <path d='M13 21h8' />
              <path d='m15 5 4 4' />
              <path d='M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z' />
            </svg>
          </button>

          {/* 삭제 아이콘 */}
          <button
            className='bg-white p-2 text-gray-500 hover:text-gray-700'
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick();
            }}
          >
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='24'
              height='24'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='lucide lucide-trash2-icon lucide-trash-2'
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

      {/* 업데이트 모달 */}
      {isUpdateModalOpen && (
        <FarmUpdateModal
          isOpen={isUpdateModalOpen}
          onClose={handleCloseUpdateModal}
          farmData={{ nickname, address, isMain }}
        />
      )}

      {/* 삭제 확인 모달 */}
      {isDeleteModalOpen && (
        <FarmDeleteModal
          isOpen={isDeleteModalOpen}
          onClose={handleCloseDeleteModal}
          onConfirm={handleConfirmDelete}
        />
      )}
    </>
  );
}

export default FarmCard;
