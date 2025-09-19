import { useToastStore } from '../../store/useToastStore';
import Toast from './Toast';

const ToastContainer = () => {
  const { toasts } = useToastStore();

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-[70] space-y-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} />
      ))}
    </div>
  );
};

export default ToastContainer;
