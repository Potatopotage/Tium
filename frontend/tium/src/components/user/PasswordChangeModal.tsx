import { useEffect } from 'react';
import usePasswordChange from '../../hooks/user/usePasswordChange';

interface PasswordChangeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PasswordChangeModal = ({ isOpen, onClose }: PasswordChangeModalProps) => {
  const {
    current,
    nextPw,
    confirm,
    setCurrent,
    setNextPw,
    setConfirm,
    errors,
    isSubmitting,
    reset,
    handleSubmit,
  } = usePasswordChange(onClose);

  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4'>
      <dialog
        open
        className='relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-lg'
      >
        <h3 className='mb-4 text-lg font-semibold'>비밀번호 수정</h3>

        <div className='space-y-4'>
          <div>
            <label
              htmlFor='currentPw'
              className='mb-1 block text-sm text-gray-600'
            >
              현재 비밀번호
            </label>
            <input
              id='currentPw'
              type='password'
              value={current}
              onChange={(e) => setCurrent(e.target.value)}
              className='w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 outline-none focus:border-green-500'
              placeholder='현재 비밀번호'
              autoComplete='current-password'
            />
            {errors.current && (
              <p className='mt-1 text-xs text-red-500'>{errors.current}</p>
            )}
          </div>

          <div>
            <label htmlFor='newPw' className='mb-1 block text-sm text-gray-600'>
              새 비밀번호
            </label>
            <input
              id='newPw'
              type='password'
              value={nextPw}
              onChange={(e) => setNextPw(e.target.value)}
              className='w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 outline-none focus:border-green-500'
              placeholder='문자+숫자+특수문자 포함 8자 이상'
              autoComplete='new-password'
            />
            {errors.nextPw && (
              <p className='mt-1 text-xs text-red-500'>{errors.nextPw}</p>
            )}
          </div>

          <div>
            <label
              htmlFor='confirmPw'
              className='mb-1 block text-sm text-gray-600'
            >
              새 비밀번호 확인
            </label>
            <input
              id='confirmPw'
              type='password'
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className='w-full rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-400 outline-none focus:border-green-500'
              placeholder='새 비밀번호 재입력'
              autoComplete='new-password'
            />
            {errors.confirm && (
              <p className='mt-1 text-xs text-red-500'>{errors.confirm}</p>
            )}
          </div>
        </div>

        <div className='mt-6 flex justify-end gap-3'>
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
            className='rounded-md bg-our-green px-4 py-2 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50'
          >
            {isSubmitting ? '저장 중...' : '변경하기'}
          </button>
        </div>
      </dialog>
    </div>
  );
};

export default PasswordChangeModal;
