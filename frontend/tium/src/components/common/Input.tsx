import React from 'react';

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number' | 'tel';
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  name?: string;
  id?: string;
  autoComplete?: string;
}

const Input = ({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  onBlur,
  onFocus,
  disabled = false,
  required = false,
  error,
  className = '',
  inputClassName = '',
  labelClassName = '',
  name,
  id,
  autoComplete,
}: InputProps) => {
  const inputId = id || name || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label 
          htmlFor={inputId}
          className={`block text-sm font-medium text-gray-700 mb-2 ${labelClassName}`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        className={`
          w-full px-4 py-3 
          border border-gray-300 
          rounded-lg 
          text-gray-900 
          placeholder-gray-400 
          focus:outline-none 
          focus:ring-2 
          focus:ring-green-500 
          focus:border-transparent
          disabled:bg-gray-100 
          disabled:cursor-not-allowed 
          disabled:text-gray-500
          transition-colors 
          duration-200
          ${error ? 'border-red-500 focus:ring-red-500' : ''}
          ${inputClassName}
        `.trim()}
      />
      
      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
