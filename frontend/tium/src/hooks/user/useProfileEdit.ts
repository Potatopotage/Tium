import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ModifyProfileRequest, MyProfileContent } from '../../types/user';
import { updateMyProfile } from '../../api/userService';
import { useToast } from '../common/useToast';

interface UseProfileEditParams {
  isOpen: boolean;
  profile: MyProfileContent | null;
  onSuccess: () => void;
  onClose: () => void;
}

interface UseProfileEditReturn {
  form: ModifyProfileRequest;
  setField: (field: keyof ModifyProfileRequest, value: string) => void;
  errors: { nickname?: string; gender?: string; age?: string };
  ageInput: string;
  setAgeInput: (value: string) => void;
  isSubmitting: boolean;
  handleSubmit: () => Promise<void>;
  reset: () => void;
}

export const useProfileEdit = ({
  isOpen,
  profile,
  onSuccess,
  onClose,
}: UseProfileEditParams): UseProfileEditReturn => {
  const { showSuccess, showError } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState<ModifyProfileRequest>({
    nickname: '',
    age: undefined,
    gender: undefined,
    address: '',
  });
  const [errors, setErrors] = useState<{
    nickname?: string;
    gender?: string;
    age?: string;
  }>({});
  const [ageInput, setAgeInput] = useState<string>('');

  const reset = useCallback(() => {
    setForm({ nickname: '', age: undefined, gender: undefined, address: '' });
    setErrors({});
    setAgeInput('');
  }, []);

  useEffect(() => {
    if (!isOpen || !profile) return;
    setForm({
      nickname: profile.nickname || '',
      age: profile.age ?? undefined,
      gender:
        profile.gender === 'F' ? 'F' : profile.gender === 'M' ? 'M' : undefined,
      address: profile.address || '',
    });
    setAgeInput(profile.age != null ? String(profile.age) : '');
    setErrors({});
  }, [isOpen, profile]);

  const validate = useMemo(() => {
    return (f: ModifyProfileRequest) => {
      const next: { nickname?: string; gender?: string; age?: string } = {};
      if (!f.nickname || f.nickname.trim().length === 0)
        next.nickname = '닉네임은 필수입니다.';
      // 성별은 선택값: 값이 있는 경우에만 유효성 검사
      if (f.gender != null && f.gender !== 'M' && f.gender !== 'F')
        next.gender = '성별은 M 또는 F만 가능합니다.';
      if (ageInput !== '' && !/^\d+$/.test(ageInput)) {
        next.age = '숫자만 입력해주세요.';
        return next;
      }
      if (f.age != null) {
        const n = Number(f.age);
        if (Number.isNaN(n) || n < 0 || n > 150)
          next.age = '나이는 0~150 사이의 숫자여야 합니다.';
      }
      return next;
    };
  }, [ageInput]);

  const setField = (field: keyof ModifyProfileRequest, value: string) => {
    if (field === 'age') {
      setAgeInput(value);
      if (value === '') {
        setErrors((prev) => ({ ...prev, age: undefined }));
        setForm((prev) => ({ ...prev, age: undefined }));
        return;
      }
      if (!/^\d+$/.test(value)) {
        setErrors((prev) => ({ ...prev, age: '숫자만 입력해주세요.' }));
        setForm((prev) => ({ ...prev, age: undefined }));
        return;
      }
      const asNumber = Number(value);
      setErrors((prev) => ({ ...prev, age: undefined }));
      setForm((prev) => ({ ...prev, age: asNumber }));
      return;
    }
    if (field === 'gender') {
      const g = value === 'F' ? 'F' : value === 'M' ? 'M' : undefined;
      setForm((prev) => ({ ...prev, gender: g }));
      return;
    }
    if (field === 'nickname') {
      setForm((prev) => ({ ...prev, nickname: value }));
      return;
    }
    if (field === 'address') {
      setForm((prev) => ({ ...prev, address: value }));
      return;
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length > 0) return;
    try {
      setIsSubmitting(true);
      const res = await updateMyProfile(form);
      if (res.success) {
        showSuccess('프로필이 수정되었습니다.');
        onSuccess();
        onClose();
      } else {
        showError(res.message || '프로필 수정에 실패했습니다.');
      }
    } catch {
      showError('프로필 수정에 실패했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    setField,
    errors,
    ageInput,
    setAgeInput,
    isSubmitting,
    handleSubmit,
    reset,
  };
};

export default useProfileEdit;
