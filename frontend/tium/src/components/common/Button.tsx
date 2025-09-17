import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  roundedButton?: boolean;
  backgroundColor?: string;
}

const Button = ({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  roundedButton = false,
  backgroundColor = '#8ECC2C',
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={
        {
          backgroundColor: disabled ? '#9CA3AF' : backgroundColor,
        } as React.CSSProperties
      }
      className={`block w-full px-6 py-3 font-medium text-white ${roundedButton ? 'rounded-full' : 'rounded-lg'} shadow-md focus:outline-none focus:ring-2 focus:ring-opacity-50 disabled:cursor-not-allowed ${className}`.trim()}
    >
      {children}
    </button>
  );
};

export default Button;
