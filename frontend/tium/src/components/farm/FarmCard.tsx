import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import FarmUpdateModal from './FarmUpdateModal';
import FarmDeleteModal from './FarmDeleteModal';
import { useFarmDelete } from '../../hooks/farm/useFarmDelete';

interface FarmCardProps {
  readonly id: number;
  readonly nickname: string;
  readonly address: string;
  readonly isMain: boolean;
  readonly onUpdated?: (data: {
    id: number;
    nickname: string;
    address: string;
    isMain: boolean;
  }) => void;
  readonly onDeleted?: (id: number) => void;
}

function FarmCard({
  id,
  nickname = '농장 이름',
  isMain = false,
  address = '주소',
  onUpdated,
  onDeleted,
}: FarmCardProps) {
  // 모달 상태 관리
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [localNickname, setLocalNickname] = useState(nickname);
  const [localAddress, setLocalAddress] = useState(address);
  const [localIsMain, setLocalIsMain] = useState(isMain);
  const { deleteFarm, isLoading: isDeleting } = useFarmDelete();

  // 로컬 표시값 동기화
  useEffect(() => {
    setLocalNickname(nickname);
    setLocalAddress(address);
    setLocalIsMain(isMain);
  }, [nickname, address, isMain]);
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

  // 농장 삭제 함수
  const handleConfirmDelete = async () => {
    const respond = await deleteFarm(id);
    if (respond.success) {
      onDeleted?.(id);
    }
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
            <h3 className='text-lg font-bold text-gray-800'>{localNickname}</h3>
            {localIsMain && (
              <span className='bg-our-green mb-0.5 flex rounded-full px-2 py-1 pt-1.5 text-xs text-white'>
                대표
              </span>
            )}
          </div>
          <p className='text-sm text-gray-600'>{localAddress}</p>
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
            disabled={isDeleting}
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
          farmData={{
            nickname: localNickname,
            address: localAddress,
            isMain: localIsMain,
          }}
          farmId={id}
          onSuccess={({
            nickname: uNickname,
            address: uAddress,
            isMain: uIsMain,
          }) => {
            setLocalNickname(uNickname);
            setLocalAddress(uAddress);
            setLocalIsMain(uIsMain);
            onUpdated?.({
              id,
              nickname: uNickname,
              address: uAddress,
              isMain: uIsMain,
            });
          }}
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
