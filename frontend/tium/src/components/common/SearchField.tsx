import React, { type ChangeEvent } from 'react';

interface SearchFieldProps {
  placeholder?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSearch: () => void;
}

const SearchField = ({
  placeholder,
  value,
  onChange,
  onSearch,
}: SearchFieldProps) => {
  return (
    // md:max-w-md를 추가하여 중간 화면 크기(md) 이상에서 최대 너비를 448px로 제한
    <div className='relative w-full md:max-w-md'>
      <input
        type='text'
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyPress={(e) => {
          if (e.key === 'Enter') {
            onSearch();
          }
        }}
        className='w-full rounded-lg border border-gray-300 py-2 pl-4 pr-10 focus:border-[#8ECC2C] focus:outline-none focus:ring-2 focus:ring-[#8ECC2C]'
      />

      <button
        onClick={onSearch}
        className='absolute right-3 top-1/2 -translate-y-1/2 transform rounded-lg p-1 text-gray-400 hover:text-[#8ECC2C] focus:outline-none focus:ring-2 focus:ring-[#8ECC2C]'
      >
        <svg
          className='h-5 w-5'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
          ></path>
        </svg>
      </button>
    </div>
  );
};

export default SearchField;
