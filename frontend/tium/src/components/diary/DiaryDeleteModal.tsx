import kongbuErase from '../../assets/kongbu/kongbu_erase.png';

interface DiaryDeleteModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onConfirm: () => void;
}

function DiaryDeleteModal({ isOpen, onClose, onConfirm }: DiaryDeleteModalProps) {
  const handleConfirm = () => {
    onConfirm();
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
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      }}
      tabIndex={-1}
      role='button'
    >
      <dialog
        className='w-full max-w-md rounded-lg bg-white p-6 shadow-lg'
        aria-modal='true'
        aria-labelledby='modal-title'
        open
      >
        <div className='text-center'>
          <h2 id='modal-title' className='mb-2 text-lg font-bold text-gray-800'>
            정말 삭제하시겠어요?
          </h2>
          <p className='mb-6 text-sm text-gray-500'>
            일지를 삭제하면 복구할 수 없습니다.
          </p>

          {/* 콩부 캐릭터 이미지 */}
          <div className='mb-6 flex justify-center'>
            <img
              src={kongbuErase}
              alt='콩부 삭제 캐릭터'
              className='h-64 w-auto'
            />
          </div>

          {/* 버튼들 */}
          <div className='flex gap-3'>
            <button
              type='button'
              onClick={onClose}
              className='flex-1 rounded-md border border-gray-300 bg-gray-100 px-4 py-2 text-gray-700 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500'
            >
              취소
            </button>
            <button
              type='button'
              onClick={handleConfirm}
              className='flex-1 rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500'
            >
              삭제
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

export default DiaryDeleteModal;
