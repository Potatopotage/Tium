import React from 'react';
import Button from '../common/Button';
import type { KakaoPlaceDocument } from '../../types/farm';
import { useAddressSearch } from '../../hooks/farm/useAddressSearch';

interface AddressInputWithSearchProps {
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
  onPlaceSelect?: (place: KakaoPlaceDocument) => void; // 장소 선택 시 호출될 함수
  isAddressSelected?: boolean; // 주소가 선택되었는지 여부
  onReSearch?: () => void; // 재검색 시 부모 알림
}

const AddressInputWithSearch = ({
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
  onPlaceSelect,
  isAddressSelected = false,
  onReSearch,
}: AddressInputWithSearchProps) => {
  const {
    searchAddress,
    places,
    isLoading,
    isSearched,
    error: searchError,
    resetSearch,
  } = useAddressSearch();

  const inputId =
    id ||
    name ||
    `address-input-${Math.random().toString(36).substring(2, 11)}`;

  // 검색 핸들러
  const handleSearch = async () => {
    if (!value?.trim()) {
      console.log('❌ 주소가 입력되지 않았습니다.');
      return;
    }

    console.log('🔍 주소 검색 시작:', value);

    try {
      // API 요청
      await searchAddress(value);
      console.log('✅ 장소 검색 성공! 응답 200');
      console.log('📋 검색 결과:', places);
    } catch (error) {
      console.log('❌ 장소 검색 실패:', error);
    }
  };

  // 재검색 초기화
  const handleReSearch = () => {
    resetSearch();
    onReSearch?.();
  };

  // 장소 선택
  const handlePlaceSelect = (place: KakaoPlaceDocument) => {
    onPlaceSelect?.(place);
    resetSearch(); // 드롭다운 닫기
  };

  // 검색 결과가 없을 때 에러 메세지 출력
  const inputError =
    error ??
    (isSearched && !isLoading && places.length === 0
      ? '검색 결과가 없습니다. 다시 검색해보세요.'
      : searchError);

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
        <div className='relative flex-[3]'>
          <input
            id={inputId}
            name={name}
            type='text'
            value={value}
            onChange={onChange}
            onBlur={onBlur}
            onFocus={onFocus}
            placeholder={placeholder}
            required={required}
            autoComplete={autoComplete}
            readOnly={isAddressSelected}
            className={`w-full rounded-lg border px-4 py-3 text-gray-900 placeholder-gray-400 transition-colors duration-200 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-green-500 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 ${inputError ? 'border-red-500 focus:ring-red-500' : isAddressSelected ? 'border-green-500 bg-green-50' : 'border-gray-300'} ${inputClassName} `.trim()}
          />
          {isAddressSelected && (
            <div className='absolute right-3 top-1/2 -translate-y-1/2 text-green-500'>
              ✓
            </div>
          )}

          {/* 검색 결과 드롭다운 (아래로 펼치기) */}
          {places.length > 0 && (
            <div className='absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-300 bg-white shadow-lg'>
              {places.map((place, index) => (
                <div
                  key={place.id || index}
                  onClick={() => handlePlaceSelect(place)}
                  className='cursor-pointer border-b border-gray-100 px-4 py-3 last:border-b-0 hover:bg-gray-50'
                >
                  <div className='font-medium text-gray-900'>
                    {place.place_name}
                  </div>
                  <div className='text-sm text-gray-600'>
                    {place.road_address_name || place.address_name}
                  </div>
                  {place.category_group_name && (
                    <div className='text-xs text-gray-500'>
                      {place.category_group_name}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className='flex-[1]'>
          <Button
            onClick={isAddressSelected ? handleReSearch : handleSearch}
            disabled={isLoading}
            className={`w-full whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium text-white transition-colors duration-200 ${isAddressSelected ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'} ${isLoading ? 'cursor-not-allowed opacity-50' : ''} `}
          >
            {isLoading ? '검색중...' : isAddressSelected ? '재검색' : '검색'}
          </Button>
        </div>
      </div>

      {inputError && <p className='mt-1 text-sm text-red-600'>{inputError}</p>}
    </div>
  );
};

export default AddressInputWithSearch;
