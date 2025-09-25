import { useState, useEffect } from 'react';
import { useToast } from '../common/useToast';
import { createDiary } from '../../api/diaryService';
import type { DiaryFormData } from '../../types/diary';
import { dataURLtoFile } from '../../api/cropsService';

export interface DiaryInitialData {
  title?: string;
  content?: string;
  initialImage?: string;
}

interface UseDiaryWriteProps {
  cropId: number;
  onSuccess: (data: DiaryFormData) => void;
  onClose?: () => void;
  initialData?: DiaryInitialData | null;
}

export const useDiaryWrite = ({
  cropId,
  onSuccess,
  onClose,
  initialData,
}: UseDiaryWriteProps) => {
  const { showWarning, showError, showSuccess } = useToast();

  const [formData, setFormData] = useState<DiaryFormData>({
    title: '',
    content: '',
    images: [],
  });
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 이미지 처리
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const currentImageCount = selectedImages.length;
    const newImageCount = files.length;

    // 최대 5장 제한 확인
    if (currentImageCount + newImageCount > 5) {
      showWarning('이미지는 최대 5장까지만 첨부 가능합니다');
      return;
    }

    // 각 파일의 크기 검증
    const maxSize = 10 * 1024 * 1024;
    for (const file of files) {
      if (file.size > maxSize) {
        showWarning('사진의 크기는 10MB를 넘을 수 없습니다');
        return;
      }
    }

    // 새 이미지 갱신
    const newImages = [...selectedImages, ...files];
    setSelectedImages(newImages);
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  // 이미지 제거
  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    setSelectedImages(newImages);
    setFormData((prev) => ({ ...prev, images: newImages }));
  };

  // 일지 제출
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 유효성 검증
    if (!formData.title.trim()) {
      showWarning('제목을 입력해주세요');
      return;
    }

    if (!formData.content.trim()) {
      showWarning('내용을 입력해주세요');
      return;
    }

    setIsLoading(true);

    try {
      // FormData 객체 생성
      const submitFormData = new FormData();
      submitFormData.append('title', formData.title.trim());
      submitFormData.append('content', formData.content.trim());

      // 이미지 파일들을 FormData에 추가
      selectedImages.forEach((file, _index) => {
        submitFormData.append('images', file);
      });

      // API 호출
      await createDiary(cropId, submitFormData);

      showSuccess('일지가 성공적으로 작성되었습니다');
      onSuccess(formData);
      resetForm();
      onClose?.();
    } catch (error) {
      console.error('일지 작성 실패:', error);
      showError('일지 작성에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ title: '', content: '', images: [] });
    setSelectedImages([]);
  };

  const updateFormData = (updates: Partial<DiaryFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  // initialData가 변경될 때만 폼 상태 초기화
  useEffect(() => {
    if (initialData) {
      updateFormData({
        title: initialData.title || '',
        content: initialData.content || '',
      });

      if (initialData.initialImage) {
        try {
          const imageFile = dataURLtoFile(
            initialData.initialImage,
            'diagnosis-result.png'
          );
          setSelectedImages([imageFile]);
          setFormData((prev) => ({ ...prev, images: [imageFile] }));
        } catch (error) {
          console.error('Data URL을 파일로 변환하는데 실패했습니다:', error);
          showError('이미지를 불러오는데 실패했습니다.');
        }
      }
    }
  }, [initialData]);

  return {
    // 상태
    formData,
    selectedImages,
    isLoading,

    // 함수
    handleImageChange,
    removeImage,
    handleSubmit,
    resetForm,
    updateFormData,
  };
};
