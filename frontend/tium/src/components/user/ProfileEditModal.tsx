import { useEffect, useState } from 'react';
import type { MyProfileContent } from '../../types/user';
import Input from '../common/Input';
import { useProfileEdit } from '../../hooks/user/useProfileEdit';
import PasswordChangeModal from './PasswordChangeModal';

interface ProfileEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: MyProfileContent | null;
  onSuccess: () => void;
}

const ProfileEditModal = ({
  isOpen,
  onClose,
  profile,
  onSuccess,
}: ProfileEditModalProps) => {
  const {
    form,
    setField,
    errors,
    ageInput,
    isSubmitting,
    handleSubmit,
    reset,
  } = useProfileEdit({
    isOpen,
    profile,
    onSuccess,
    onClose,
  });

  const [isPwModalOpen, setIsPwModalOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  const handleChange = (
    field: 'nickname' | 'gender' | 'age' | 'address',
    value: string
  ) => {
    setField(field, value);
  };

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4'>
      <button
        type='button'
        aria-label='배경 클릭하여 닫기'
        onClick={onClose}
        className='absolute inset-0 h-full w-full bg-transparent'
      />
      <dialog
        open
        className='relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-lg'
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
        }}
      >
        <h3 className='mb-4 text-lg font-semibold'>프로필 수정</h3>

        <div className='space-y-4'>
          <div>
            <Input
              id='nickname'
              label='닉네임'
              required
              value={form.nickname}
              onChange={(e) => handleChange('nickname', e.target.value)}
              placeholder='닉네임'
              error={errors.nickname}
              inputClassName='!px-3 !py-2'
            />
          </div>

          <div>
            <span className='mb-1 block text-sm text-gray-600'>
              성별<span className='ml-1 text-red-500'>*</span>
            </span>
            <div className='flex gap-3 text-gray-900'>
              <label className='flex items-center gap-2'>
                <input
                  type='radio'
                  name='gender'
                  value='M'
                  checked={form.gender === 'M'}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  required
                />
                <span className='text-gray-900'>남</span>
              </label>
              <label className='flex items-center gap-2'>
                <input
                  type='radio'
                  name='gender'
                  value='F'
                  checked={form.gender === 'F'}
                  onChange={(e) => handleChange('gender', e.target.value)}
                  required
                />
                <span className='text-gray-900'>여</span>
              </label>
            </div>
            {errors.gender && (
              <p className='mt-1 text-xs text-red-500'>{errors.gender}</p>
            )}
          </div>

          <div>
            <label htmlFor='age' className='mb-1 block text-sm text-gray-600'>
              나이
            </label>
            <input
              id='age'
              type='text'
              value={ageInput}
              onChange={(e) => handleChange('age', e.target.value)}
              className='w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 outline-none focus:border-green-500'
              placeholder='나이(선택)'
              inputMode='numeric'
              pattern='\\d*'
            />
            {errors.age && (
              <p className='mt-1 text-xs text-red-500'>{errors.age}</p>
            )}
          </div>

          <div>
            <label
              htmlFor='address'
              className='mb-1 block text-sm text-gray-600'
            >
              주소
            </label>
            <input
              id='address'
              type='text'
              value={form.address ?? ''}
              onChange={(e) => handleChange('address', e.target.value)}
              className='w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 outline-none focus:border-green-500'
              placeholder='주소(선택)'
            />
          </div>
        </div>

        <div className='mt-6 flex justify-end gap-3'>
          <button
            type='button'
            onClick={() => setIsPwModalOpen(true)}
            className='mr-auto bg-transparent p-0 text-sm font-semibold text-red-500 underline underline-offset-4 hover:text-red-600'
          >
            비밀번호 수정
          </button>
          <button
            onClick={onClose}
            className='rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500'
            disabled={isSubmitting}
          >
            취소
          </button>
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className='bg-our-green rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50'
          >
            {isSubmitting ? '저장 중...' : '저장'}
          </button>
        </div>
        <PasswordChangeModal
          isOpen={isPwModalOpen}
          onClose={() => setIsPwModalOpen(false)}
        />
      </dialog>
    </div>
  );
};

export default ProfileEditModal;
