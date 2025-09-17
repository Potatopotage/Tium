import Button from './Button';

interface ActionButtonsProps {
  cancelText?: string;
  confirmText?: string;
  onCancel?: () => void;
  onConfirm?: () => void;
  cancelColor?: string;
  confirmColor?: string;
  disabled?: boolean;
  className?: string;
}

const ActionButtons = ({
  cancelText = '취소',
  confirmText = '삭제',
  onCancel,
  onConfirm,
  cancelColor = '#F3F4F6', // gray-100
  confirmColor = '#EF4444', // red-500
  disabled = false,
  className = '',
}: ActionButtonsProps) => {
  return (
    <div className={`flex gap-3 ${className}`}>
      <Button
        onClick={onCancel}
        backgroundColor={cancelColor}
        className='flex-1 text-black'
        roundedButton={false}
      >
        {cancelText}
      </Button>
      <Button
        onClick={onConfirm}
        backgroundColor={confirmColor}
        className='flex-1'
        roundedButton={false}
        disabled={disabled}
      >
        {confirmText}
      </Button>
    </div>
  );
};

export default ActionButtons;
