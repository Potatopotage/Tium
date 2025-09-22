import kongbuHarvest from '../../assets/kongbu/kongbu_harvest.png';

interface CropHarvestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function CropHarvestModal({ isOpen, onClose, onConfirm }: CropHarvestModalProps) {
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
        <div className='text-center'>
          <h2 id='modal-title' className='mb-2 text-lg font-bold text-gray-800'>
            수확하시겠어요?
          </h2>
          <p className='mb-6 text-sm text-gray-500'>
            작물을 수확하면 성장 기록이 완료됩니다.
          </p>

          {/* 콩부 수확 캐릭터 이미지 */}
          <div className='mb-6 flex justify-center'>
            <img
              src={kongbuHarvest}
              alt='콩부 수확 캐릭터'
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
              className='flex-1 rounded-md bg-[#8ECC2C] px-4 py-2 text-white hover:bg-[#7CBF2A] focus:outline-none focus:ring-2 focus:ring-[#8ECC2C]'
            >
              수확하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CropHarvestModal;
