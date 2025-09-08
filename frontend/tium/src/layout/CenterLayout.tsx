import React from 'react';

interface CenterLayoutProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const CenterLayout = ({
  children,
  maxWidth = 'md',
  className = '',
}: CenterLayoutProps) => {
  const maxWidthClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  };

  return (
    <div
      className={`flex min-h-screen w-screen items-center justify-center bg-white ${className}`}
    >
      <div className={`w-full ${maxWidthClasses[maxWidth]} px-5`}>
        {children}
      </div>
    </div>
  );
};

export default CenterLayout;
