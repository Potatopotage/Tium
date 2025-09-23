import { useCallback, useState, useEffect } from 'react';
import { updateDiary, deleteDiary, getDiaryList } from '../../api/diaryService';
import { useToast } from '../common/useToast';
import type { DiaryDetailResponse } from '../../types/diary';

interface DiaryEditFormData {
  title: string;
  content: string;
}

export const useDiary = () => {
  const { showSuccess, showError } = useToast();

  // 일지 수정 API 호출 함수
  const updateDiaryById = useCallback(
    async (cropId: number, diaryId: number, formData: FormData) => {
      try {
        const response = await updateDiary(cropId, diaryId, formData);
        if (response.success) {
          showSuccess('일지가 성공적으로 수정되었습니다.');
          return true;
        } else {
          showError('일지 수정에 실패했습니다.');
          return false;
        }
      } catch (error) {
        console.error('일지 수정 실패:', error);
        showError('일지 수정에 실패했습니다.');
        return false;
      }
    },
    [showSuccess, showError]
  );

  // 일지 삭제 함수
  const deleteDiaryById = useCallback(
    async (cropId: number, diaryId: number) => {
      try {
        const response = await deleteDiary(cropId, diaryId);
        if (response.success) {
          showSuccess('일지가 성공적으로 삭제되었습니다.');
          return true;
        } else {
          showError('일지 삭제에 실패했습니다.');
          return false;
        }
      } catch (error) {
        console.error('일지 삭제 실패:', error);
        showError('일지 삭제에 실패했습니다.');
        return false;
      }
    },
    [showSuccess, showError]
  );

  return {
    updateDiaryById,
    deleteDiaryById,
  };
};

export const useDiaryDuplicate = () => {
  const { deleteDiaryById } = useDiary();

  // 오늘 날짜의 일지 중복 체크
  const checkTodayDiary = useCallback(async (cropId: number) => {
    try {
      const response = await getDiaryList(cropId);
      if (response.success) {
        const today = new Date();
        const todayString = today.toISOString().split('T')[0]; // YYYY-MM-DD 형식

        const todayDiary = response.content.diaries.find((diary) => {
          const diaryDate = diary.createdAt.split('T')[0];
          return diaryDate === todayString;
        });

        return todayDiary || null;
      }
      return null;
    } catch (error) {
      console.error('일지 목록 조회 실패:', error);
      return null;
    }
  }, []);

  // 중복 일지 삭제 후 새 일지 작성 진행
  const handleDeleteAndContinue = useCallback(async (
    cropId: number,
    diaryId: number,
    onSuccess: () => void
  ) => {
    const success = await deleteDiaryById(cropId, diaryId);
    if (success) {
      onSuccess();
    }
    return success;
  }, [deleteDiaryById]);

  return {
    checkTodayDiary,
    handleDeleteAndContinue,
  };
};

// 일지 수정 함수
export const useDiaryEdit = (
  cropId: number,
  diaryId: number,
  diary: DiaryDetailResponse | null,
  isOpen: boolean,
  onSuccess: () => void,
  onClose: () => void
) => {
  const [formData, setFormData] = useState<DiaryEditFormData>({
    title: '',
    content: '',
  });
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { updateDiaryById } = useDiary();
  const { showWarning } = useToast();

  // 기존 일지 데이터로 폼 초기화
  useEffect(() => {
    if (diary && isOpen) {
      setFormData({
        title: diary.title,
        content: diary.content,
      });
      setSelectedImages([]);
    }
  }, [diary, isOpen]);

  const updateFormData = useCallback((updates: Partial<DiaryEditFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  }, []);

  const handleImageChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || []);
      const currentImageCount = selectedImages.length;
      const newImageCount = files.length;

      // 최대 5장 제한 확인
      if (currentImageCount + newImageCount > 5) {
        showWarning('이미지는 최대 5장까지만 첨부 가능합니다');
        return;
      }

      // 각 파일의 크기 검증
      const maxSize = 10 * 1024 * 1024; // 10MB
      for (const file of files) {
        if (file.size > maxSize) {
          showWarning('사진의 크기는 10MB를 넘을 수 없습니다');
          return;
        }
      }

      setSelectedImages((prev) => [...prev, ...files]);
    },
    [selectedImages.length, showWarning]
  );

  const removeImage = useCallback((index: number) => {
    setSelectedImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!formData.title.trim() || !formData.content.trim()) {
      return;
    }

    setIsLoading(true);
    try {
      const submitFormData = new FormData();
      submitFormData.append('title', formData.title);
      submitFormData.append('content', formData.content);

      // 새로운 이미지가 있으면 추가
      selectedImages.forEach((file) => {
        submitFormData.append('images', file);
      });

      const success = await updateDiaryById(cropId, diaryId, submitFormData);
      if (success) {
        onSuccess();
        setFormData({ title: '', content: '' });
        setSelectedImages([]);
        onClose();
      }
    } catch (error) {
      console.error('일지 수정 실패:', error);
    } finally {
      setIsLoading(false);
    }
  }, [
    formData,
    selectedImages,
    updateDiaryById,
    cropId,
    diaryId,
    onSuccess,
    onClose,
  ]);

  const resetForm = useCallback(() => {
    setFormData({ title: '', content: '' });
    setSelectedImages([]);
  }, []);

  return {
    formData,
    selectedImages,
    isLoading,
    updateFormData,
    handleImageChange,
    removeImage,
    handleSubmit,
    resetForm,
  };
};
