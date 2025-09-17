import React from 'react';
import Button from '../common/Button';
import { useEmailCheck } from '../../hooks/auth/useEmailCheck';

interface EmailInputWithCheckProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  name?: string;
  id?: string;
  autoComplete?: string;
  onEmailCheckResult?: (isAvailable: boolean, error?: string) => void; // 중복 체크 결과를 부모에게 전달
}

const EmailInputWithCheck = ({
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  onFocus,
  required = false,
  error,
  className = '',
  inputClassName = '',
  labelClassName = '',
  name,
  id,
  autoComplete,
  onEmailCheckResult,
}: EmailInputWithCheckProps) => {
  // 훅 변수 할당
  const {
    emailCheckState,
    checkEmailDuplicate,
    resetEmailCheck,
    validateEmail,
  } = useEmailCheck();

  // 이메일 중복 확인 처리 함수
  const handleEmailDuplicateCheck = async () => {
    // 없으면 바로 return
    if (!value?.trim()) return;

    try {
      await checkEmailDuplicate(value, onEmailCheckResult);
    } catch (error) {
      // 에러는 이미 onResult 콜백에서 처리됨
      console.error('이메일 중복 확인 오류:', error);
    }
  };

  // 이메일 값이 변경되면 중복 확인 상태 초기화
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (emailCheckState.isChecked) {
      resetEmailCheck();
    }
    onChange?.(e);
  };
  const inputId =
    id || name || `email-input-${Math.random().toString(36).substring(2, 11)}`;

  // 중복 확인 버튼 활성화 조건
  const canCheckDuplicate =
    value &&
    value.trim() !== '' &&
    !emailCheckState.isChecking &&
    !validateEmail(value); // 이메일 형식 오류가 없을 때만 활성화

  // 중복 확인 버튼 텍스트
  const getButtonText = () => {
    if (emailCheckState.isChecking) return '확인중...';
    if (emailCheckState.isChecked) {
      return emailCheckState.isAvailable ? '사용가능' : '중복됨';
    }
    return '중복확인';
  };

  // 중복 확인 버튼 스타일
  const getButtonStyle = () => {
    if (emailCheckState.isChecked) {
      return emailCheckState.isAvailable
        ? 'bg-green-500 hover:bg-green-600 text-white'
        : 'bg-red-500 hover:bg-red-600 text-white';
    }
    return 'bg-gray-500 hover:bg-gray-600 text-white';
  };

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className={`mb-2 block text-sm font-medium text-gray-700 ${labelClassName}`}
        >
          {label}
          {required && <span className='ml-1 text-red-500'>*</span>}
        </label>
      )}

      <div className='flex gap-2'>
        <div className='flex-[3]'>
          <input
            id={inputId}
            name={name}
            type='email'
            value={value}
            onChange={handleInputChange}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={placeholder}
            required={required}
            autoComplete={autoComplete}
            className={`w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 ${error ? 'border-red-500 focus:ring-red-500' : ''} ${inputClassName} `.trim()}
          />
        </div>

        <div className='flex-[1]'>
          <Button
            onClick={handleEmailDuplicateCheck}
            disabled={!canCheckDuplicate}
            className={`w-full whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-200 ${getButtonStyle()} ${!canCheckDuplicate ? 'cursor-not-allowed opacity-50' : ''} `}
          >
            {getButtonText()}
          </Button>
        </div>
      </div>

      {/* 에러 메시지 또는 중복 확인 상태 메시지 */}
      {error || emailCheckState.error ? (
        <p className='mt-1 text-sm text-red-600'>
          {error || emailCheckState.error}
        </p>
      ) : emailCheckState.isChecked ? (
        <p
          className={`mt-1 text-sm ${emailCheckState.isAvailable ? 'text-green-600' : 'text-red-600'}`}
        >
          {emailCheckState.isAvailable
            ? '사용 가능한 이메일입니다.'
            : '이미 사용 중인 이메일입니다.'}
        </p>
      ) : null}
    </div>
  );
};

export default EmailInputWithCheck;
