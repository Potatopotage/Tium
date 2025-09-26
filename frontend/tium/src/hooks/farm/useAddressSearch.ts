import { useState } from 'react';
import axios from 'axios';
import type { KakaoPlaceResponse } from '../../types/farm';

interface UseAddressSearchState {
  places: KakaoPlaceResponse['documents'];
  isLoading: boolean;
  error: string | null;
  isSearched: boolean;
}

interface UseAddressSearchReturn extends UseAddressSearchState {
  searchAddress: (query: string) => Promise<void>;
  resetSearch: () => void;
}

export const useAddressSearch = (): UseAddressSearchReturn => {
  const [state, setState] = useState<UseAddressSearchState>({
    places: [],
    isLoading: false,
    error: null,
    isSearched: false,
  });

  const searchAddress = async (query: string): Promise<void> => {
    const KAKAO_REST_API_KEY = import.meta.env.VITE_KAKAO_REST_API_KEY;

    if (!KAKAO_REST_API_KEY) {
      setState((prev) => ({
        ...prev,
        error: '카카오 REST API 키가 설정되지 않았습니다.',
        isLoading: false,
      }));
      return;
    }

    // 서치 시작
    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const params = {
        query,
      };

      // API 요청
      const response = await axios.get<KakaoPlaceResponse>(
        'https://dapi.kakao.com/v2/local/search/keyword.json',
        {
          headers: {
            Authorization: `KakaoAK ${KAKAO_REST_API_KEY}`,
          },
          params,
        }
      );

      // 서치 성공 상태 반영
      setState((prev) => ({
        ...prev,
        places: response.data.documents,
        isLoading: false,
        isSearched: true,
        error: null,
      }));
      // 서치 실패 상태 반영
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : '주소 검색 중 오류가 발생했습니다.',
      }));
    }
  };

  // 서치 초기화
  const resetSearch = () => {
    setState({
      places: [],
      isLoading: false,
      error: null,
      isSearched: false,
    });
  };

  return {
    ...state,
    searchAddress,
    resetSearch,
  };
};
