import React, { useEffect, useState } from 'react';
import { getFarmAPI } from '../../api/farmService';
import { useFarmUpdate } from '../../hooks/farm/useFarmUpdate';
import { useToast } from '../../hooks/common/useToast';

interface FarmData {
  nickname: string;
  address: string;
  isMain: boolean;
}

interface FarmUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmData: FarmData;
  farmId: number;
  onSuccess?: (updated: {
    nickname: string;
    address: string;
    isMain: boolean;
  }) => void;
}

function FarmUpdateModal({
  isOpen,
  onClose,
  farmData,
  farmId,
  onSuccess,
}: FarmUpdateModalProps) {
  // 폼 입력 상태 관리
  const [formData, setFormData] = useState({
    nickname: farmData.nickname,
    address: farmData.address,
    isMain: farmData.isMain,
  });

  // 기존 좌표 보존용 (UI 비노출)
  const [originalLatitude, setOriginalLatitude] = useState<number | null>(null);
  const [originalLongitude, setOriginalLongitude] = useState<number | null>(
    null
  );

  // 상세 조회로 좌표 확보
  useEffect(() => {
    if (!isOpen) return;
    const fetchDetail = async () => {
      try {
        const res = await getFarmAPI(farmId);
        if (res.success && res.content) {
          setOriginalLatitude(res.content.latitude);
          setOriginalLongitude(res.content.longitude);
          // 최신 주소 반영(입력 UI는 없지만, 기존 값 전송을 위해 유지)
          setFormData((prev) => ({ ...prev, address: res.content.address }));
        }
      } catch (_) {
        // 좌표 조회 실패 시 저장을 막기 위해 null 유지
      }
    };
    fetchDetail();
  }, [farmId, isOpen]);

  const { isLoading, error, updateFarm } = useFarmUpdate({
    farmId,
    originalIsMain: farmData.isMain,
    originalLatitude: originalLatitude ?? 0,
    originalLongitude: originalLongitude ?? 0,
  });
  const { showSuccess, showError } = useToast();

  // 입력 핸들러
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (originalLatitude == null || originalLongitude == null) return;
    const result = await updateFarm({
      nickname: formData.nickname,
      address: formData.address,
      isMain: formData.isMain,
    });
    if (result.success) {
      showSuccess('농장이 수정되었습니다.');
      onSuccess?.({
        nickname: formData.nickname,
        address: formData.address,
        isMain: formData.isMain,
      });
      onClose();
    } else {
      showError(result.message || '농장 수정에 실패했습니다.');
    }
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
              disabled={
                isLoading ||
                originalLatitude == null ||
                originalLongitude == null
              }
              className='flex-1 rounded-md bg-our-green px-4 py-2 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50'
            >
              {isLoading ? '저장 중...' : '저장'}
            </button>
          </div>
        </form>
        {error && (
          <p className='mt-3 text-center text-sm text-red-600'>{error}</p>
        )}
      </div>
    </div>
  );
}

export default FarmUpdateModal;
