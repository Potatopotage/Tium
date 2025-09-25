import { useState } from 'react';
import { createFarmAPI, getFarmListAPI } from '../../api/farmService';
import type { CreateFarmRequest, KakaoPlaceDocument } from '../../types/farm';
import { useToast } from '../common/useToast';
import { useNavigate } from 'react-router-dom';

export const useFarmRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    farmAddress: '',
    nickname: '',
    startDate: '',
    // endDate: '',
    isMain: false,
  });

  const [selectedPlace, setSelectedPlace] = useState<KakaoPlaceDocument | null>(
    null
  );
  const [isSelected, setIsSelected] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();

  const setField = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const setPlace = (place: KakaoPlaceDocument) => {
    setSelectedPlace(place);
    setField('farmAddress', place.place_name);
    setIsSelected(true);
  };

  const buildPayload = (): CreateFarmRequest => {
    if (!selectedPlace) throw new Error('장소를 선택해주세요.');
    const latitude = parseFloat(selectedPlace.y);
    const longitude = parseFloat(selectedPlace.x);

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      throw new Error('좌표 변환에 실패했습니다. 다른 장소를 선택해 주세요.');
    }

    return {
      latitude,
      longitude,
      address: selectedPlace.road_address_name || selectedPlace.address_name,
      nickname: formData.nickname,
      startDate: formData.startDate || undefined,
      // endDate: formData.endDate || undefined,
      isMain: Boolean(formData.isMain),
    };
  };

  const isFormValid = Boolean(
    formData.nickname && formData.farmAddress && isSelected
  );

  const handleFarmRegister = async () => {
    setIsSubmitting(true);

    try {
      const CreateFarmData = buildPayload();

      // 생성 전 목록 스냅샷
      const beforeListRes = await getFarmListAPI();
      const beforeIds = new Set(
        (beforeListRes.content ?? []).map((f: any) => f.id)
      );

      const response = await createFarmAPI(CreateFarmData);

      if (!response.success) {
        showError('농장 등록에 실패했습니다. 다시 시도해 주세요.');
        return;
      }

      // 생성 후 목록 재조회
      const afterListRes = await getFarmListAPI();
      const afterList = afterListRes.content ?? [];
      const newFarm = afterList.find((f: any) => !beforeIds.has(f.id));

      showSuccess('농장이 등록되었습니다.');
      if (newFarm?.id != null) {
        navigate(`/?farmId=${newFarm.id}`);
      } else {
        navigate(`/`);
      }
    } catch (error) {
      const message =
        (error as any)?.response?.data?.message ||
        (error instanceof Error
          ? error.message
          : '농장 등록 중 오류가 발생했습니다.');
      showError(message);
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    formData,
    setField,
    setPlace,
    selectedPlace,
    isSubmitting,
    handleFarmRegister,
    isFormValid,
  };
};
