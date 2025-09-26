import { useCallback, useEffect, useMemo, useState } from 'react';
import { changePassword, matchPassword } from '../../api/userService';
import { useToast } from '../common/useToast';
import { validatePassword } from '../auth/useAuthValidation';

interface UsePasswordChangeReturn {
  current: string;
  nextPw: string;
  confirm: string;
  setCurrent: (v: string) => void;
  setNextPw: (v: string) => void;
  setConfirm: (v: string) => void;
  errors: { current?: string; nextPw?: string; confirm?: string };
  isSubmitting: boolean;
  reset: () => void;
  handleSubmit: () => Promise<void>;
}

export const usePasswordChange = (
  onClose?: () => void
): UsePasswordChangeReturn => {
  const { showSuccess, showError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [current, setCurrent] = useState('');
  const [nextPw, setNextPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{
    current?: string;
    nextPw?: string;
    confirm?: string;
  }>({});

  const reset = useCallback(() => {
    setCurrent('');
    setNextPw('');
    setConfirm('');
    setErrors({});
  }, []);

  const localValidate = useMemo(() => {
    return (): { valid: boolean; errors: typeof errors } => {
      const next: typeof errors = {};
      if (!current) next.current = '현재 비밀번호를 입력해주세요.';
      if (!nextPw) next.nextPw = '새 비밀번호를 입력해주세요.';
      const pwError = nextPw ? validatePassword(nextPw) : '';
      if (pwError) next.nextPw = pwError;
      if (!next.nextPw && current && nextPw && current === nextPw) {
        next.nextPw = '동일한 비밀번호로는 변경할 수 없습니다.';
      }
      if (confirm !== nextPw) next.confirm = '비밀번호가 일치하지 않습니다.';
      return { valid: Object.keys(next).length === 0, errors: next };
    };
  }, [current, nextPw, confirm]);

  const handleSubmit = async () => {
    if (isSubmitting) return;
    const { valid, errors: v } = localValidate();
    setErrors(v);
    if (!valid) return;

    try {
      setIsSubmitting(true);
      const match = await matchPassword(current);
      if (!match.success || !match.content) {
        setErrors((prev) => ({
          ...prev,
          current: '현재 비밀번호와 다릅니다.',
        }));
        return;
      }
      const res = await changePassword(nextPw);
      if (res.success) {
        showSuccess('비밀번호가 변경되었습니다.');
        onClose?.();
      } else {
        showError(res.message || '비밀번호 변경에 실패했습니다.');
      }
    } catch (e) {
      console.error(e);
      showError('비밀번호 변경에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    let msg: string | undefined = undefined;
    if (nextPw.length > 0) {
      msg = validatePassword(nextPw) || undefined;
      if (!msg && current && nextPw && current === nextPw) {
        msg = '동일한 비밀번호로는 변경할 수 없습니다.';
      }
    }
    setErrors((prev) => ({
      ...prev,
      nextPw: msg,
    }));
  }, [current, nextPw]);

  useEffect(() => {
    setErrors((prev) => ({
      ...prev,
      confirm:
        confirm.length === 0
          ? undefined
          : confirm === nextPw
            ? undefined
            : '비밀번호가 일치하지 않습니다.',
    }));
  }, [confirm, nextPw]);

  return {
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
  };
};

export default usePasswordChange;
