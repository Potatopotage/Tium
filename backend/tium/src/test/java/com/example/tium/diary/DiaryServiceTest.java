package com.example.tium.diary;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.web.multipart.MultipartFile;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.util.JsonConverter;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.service.CropService;
import com.example.tium.diary.dto.request.DiaryRequest;
import com.example.tium.diary.dto.response.DiaryListResponse;
import com.example.tium.diary.dto.response.DiaryResponse;
import com.example.tium.diary.entity.Diary;
import com.example.tium.diary.exception.DiaryErrorCode;
import com.example.tium.diary.repository.DiaryRepository;
import com.example.tium.diary.service.DiaryService;
import com.fasterxml.jackson.core.type.TypeReference;

@ExtendWith(MockitoExtension.class)
@DisplayName("DiaryService 단위 테스트")
@MockitoSettings(strictness = Strictness.LENIENT)
public class DiaryServiceTest {

	@Mock
	private DiaryRepository diaryRepository;

	@Mock
	private CropService cropService;

	@Mock
	private JsonConverter converter;

	@Mock
	private com.example.tium.common.util.MinioImageUtil minioImageUtil;

	@InjectMocks
	private DiaryService diaryService;

	@Test
	@DisplayName("일기 생성 성공")
	void createDiary_Success() {
		// given
		Long cropId = 1L;
		Long userId = 1L;

		// MultipartFile Mock 생성
		MultipartFile mockFile1 = mock(MultipartFile.class);
		MultipartFile mockFile2 = mock(MultipartFile.class);
		given(mockFile1.getOriginalFilename()).willReturn("image1.jpg");
		given(mockFile2.getOriginalFilename()).willReturn("image2.jpg");

		DiaryRequest request = new DiaryRequest("오늘의 농장 일기", "작물이 잘 자라고 있습니다.", List.of(mockFile1, mockFile2));

		Crop mockCrop = createMockCrop(cropId, userId);
		String serializedImages = "[\"image1.jpg\",\"image2.jpg\"]";
		Diary savedDiary = createMockDiary(1L, cropId);

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(minioImageUtil.uploadImage(any(MultipartFile.class))).willReturn("image1.jpg", "image2.jpg");
		given(converter.toJson(any(List.class))).willReturn(serializedImages);
		given(diaryRepository.save(any(Diary.class))).willReturn(savedDiary);

		// when
		diaryService.createDiary(cropId, request, userId);

		// then
		verify(cropService).getCropById(cropId);
		verify(converter).toJson(any(List.class)); // 변경된 부분
		verify(diaryRepository).save(argThat(
			diary -> diary.getTitle().equals(request.title()) && diary.getContent().equals(request.content())
				&& diary.getImageUrlJson().equals(serializedImages)));
	}

	@Test
	@DisplayName("일기 생성 성공 - 이미지 없음")
	void createDiary_Success_NoImages() {
		// given
		Long cropId = 1L;
		Long userId = 1L;
		DiaryRequest request = new DiaryRequest("오늘의 농장 일기", "작물이 잘 자라고 있습니다.", null);

		Crop mockCrop = createMockCrop(cropId, userId);
		Diary savedDiary = createMockDiary(1L, cropId);

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.save(any(Diary.class))).willReturn(savedDiary);

		// when
		diaryService.createDiary(cropId, request, userId);

		// then
		verify(cropService).getCropById(cropId);
		verify(converter, never()).toJson(any());
		verify(diaryRepository).save(argThat(
			diary -> diary.getTitle().equals(request.title()) && diary.getContent().equals(request.content())
				&& diary.getImageUrlJson() == null));
	}

	@Test
	@DisplayName("일기 생성 실패 - 권한 없음")
	void createDiary_Fail_UnauthorizedAccess() {
		// given
		Long cropId = 1L;
		Long userId = 1L;
		Long otherUserId = 2L;
		DiaryRequest request = new DiaryRequest("제목", "내용", null);

		Crop mockCrop = createMockCrop(cropId, otherUserId); // 다른 사용자의 작물

		given(cropService.getCropById(cropId)).willReturn(mockCrop);

		// when & then
		assertThatThrownBy(() -> diaryService.createDiary(cropId, request, userId)).isInstanceOf(
			BusinessException.class).extracting("errorCode").isEqualTo(DiaryErrorCode.UNAUTHORIZED_ACCESS);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository, never()).save(any());
	}

	@Test
	@DisplayName("일기 조회 성공")
	void getDiary_Success() {
		// given
		Long cropId = 1L;
		Long diaryId = 1L;
		Long userId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId);
		Diary mockDiary = createMockDiary(diaryId, cropId);
		List<String> deserializedImages = List.of("image1.jpg", "image2.jpg");

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.of(mockDiary));
		given(converter.fromJson(anyString(), any(TypeReference.class))).willReturn(deserializedImages);

		// when
		DiaryResponse result = diaryService.getDiary(cropId, diaryId, userId);

		// then
		assertThat(result.id()).isEqualTo(diaryId);
		assertThat(result.cropId()).isEqualTo(cropId);
		assertThat(result.title()).isEqualTo(mockDiary.getTitle());
		assertThat(result.content()).isEqualTo(mockDiary.getContent());
		assertThat(result.imageUrl()).isEqualTo(deserializedImages);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(converter).fromJson(anyString(), any(TypeReference.class));
	}

	@Test
	@DisplayName("일기 조회 실패 - 일기 없음")
	void getDiary_Fail_DiaryNotFound() {
		// given
		Long cropId = 1L;
		Long diaryId = 999L;
		Long userId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId);

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> diaryService.getDiary(cropId, diaryId, userId)).isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(DiaryErrorCode.DIARY_NOT_FOUND);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(converter, never()).fromJson(any(), any(TypeReference.class));
	}

	@Test
	@DisplayName("일기 조회 실패 - 작물 불일치")
	void getDiary_Fail_DiaryNotBelongToCrop() {
		// given
		Long cropId = 1L;
		Long diaryId = 1L;
		Long userId = 1L;
		Long otherCropId = 2L;

		Crop mockCrop = createMockCrop(cropId, userId);
		Diary mockDiary = createMockDiary(diaryId, otherCropId); // 다른 작물의 일기

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.of(mockDiary));

		// when & then
		assertThatThrownBy(() -> diaryService.getDiary(cropId, diaryId, userId)).isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(DiaryErrorCode.UNAUTHORIZED_ACCESS);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(converter, never()).fromJson(any(), any(TypeReference.class));
	}

	@Test
	@DisplayName("작물별 일기 목록 조회 성공")
	void getDiariesByCrop_Success() {
		// given
		Long cropId = 1L;
		Long userId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId);
		List<Diary> mockDiaries = List.of(createMockDiary(1L, cropId), createMockDiary(2L, cropId),
			createMockDiary(3L, cropId));
		List<String> deserializedImages = List.of("image1.jpg");

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByCropIdAndNotDeleted(cropId)).willReturn(mockDiaries);
		given(converter.fromJson(anyString(), any(TypeReference.class))).willReturn(deserializedImages);

		// when
		DiaryListResponse result = diaryService.getDiariesByCrop(cropId, userId);

		// then
		assertThat(result.diaries()).hasSize(3);
		assertThat(result.count()).isEqualTo(3);
		assertThat(result.diaries().get(0).cropId()).isEqualTo(cropId);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByCropIdAndNotDeleted(cropId);
		verify(converter, times(3)).fromJson(anyString(), any(TypeReference.class));
	}

	@Test
	@DisplayName("작물별 일기 목록 조회 성공 - 빈 목록")
	void getDiariesByCrop_Success_EmptyList() {
		// given
		Long cropId = 1L;
		Long userId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId);
		List<Diary> emptyDiaries = List.of();

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByCropIdAndNotDeleted(cropId)).willReturn(emptyDiaries);

		// when
		DiaryListResponse result = diaryService.getDiariesByCrop(cropId, userId);

		// then
		assertThat(result.diaries()).isEmpty();
		assertThat(result.count()).isEqualTo(0);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByCropIdAndNotDeleted(cropId);
		verify(converter, never()).fromJson(any(), any(TypeReference.class));
	}

	@Test
	@DisplayName("일기 수정 성공")
	void updateDiary_Success() {
		// given
		Long cropId = 1L;
		Long diaryId = 1L;
		Long userId = 1L;

		// MultipartFile Mock 생성
		MultipartFile mockFile = mock(MultipartFile.class);
		given(mockFile.getOriginalFilename()).willReturn("new_image.jpg");

		DiaryRequest request = new DiaryRequest("수정된 제목", "수정된 내용", List.of(mockFile));

		Crop mockCrop = createMockCrop(cropId, userId);
		Diary mockDiary = createMockDiary(diaryId, cropId);
		String serializedImages = "[\"new_image.jpg\"]";

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.of(mockDiary));
		given(minioImageUtil.uploadImage(any(MultipartFile.class))).willReturn("new_image.jpg");
		given(converter.toJson(any(List.class))).willReturn(serializedImages);

		// when
		diaryService.updateDiary(cropId, diaryId, request, userId);

		// then
		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(converter).toJson(any(List.class));
	}

	@Test
	@DisplayName("일기 수정 실패 - 일기 없음")
	void updateDiary_Fail_DiaryNotFound() {
		// given
		Long cropId = 1L;
		Long diaryId = 999L;
		Long userId = 1L;
		DiaryRequest request = new DiaryRequest("제목", "내용", null);

		Crop mockCrop = createMockCrop(cropId, userId);

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> diaryService.updateDiary(cropId, diaryId, request, userId)).isInstanceOf(
			BusinessException.class).extracting("errorCode").isEqualTo(DiaryErrorCode.DIARY_NOT_FOUND);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(converter, never()).toJson(any());
	}

	@Test
	@DisplayName("일기 삭제 성공")
	void deleteDiary_Success() {
		// given
		Long cropId = 1L;
		Long diaryId = 1L;
		Long userId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId);
		Diary mockDiary = createMockDiary(diaryId, cropId);

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.of(mockDiary));

		// when
		diaryService.deleteDiary(cropId, diaryId, userId);

		// then
		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(mockDiary).softDelete();
	}

	@Test
	@DisplayName("일기 삭제 실패 - 일기 없음")
	void deleteDiary_Fail_DiaryNotFound() {
		// given
		Long cropId = 1L;
		Long diaryId = 999L;
		Long userId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId);

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> diaryService.deleteDiary(cropId, diaryId, userId)).isInstanceOf(
			BusinessException.class).extracting("errorCode").isEqualTo(DiaryErrorCode.DIARY_NOT_FOUND);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
	}

	@Test
	@DisplayName("일기 삭제 실패 - 작물 불일치")
	void deleteDiary_Fail_DiaryNotBelongToCrop() {
		// given
		Long cropId = 1L;
		Long diaryId = 1L;
		Long userId = 1L;
		Long otherCropId = 2L;

		Crop mockCrop = createMockCrop(cropId, userId);
		Diary mockDiary = createMockDiary(diaryId, otherCropId); // 다른 작물의 일기

		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(diaryRepository.findByIdAndNotDeleted(diaryId)).willReturn(Optional.of(mockDiary));

		// when & then
		assertThatThrownBy(() -> diaryService.deleteDiary(cropId, diaryId, userId)).isInstanceOf(
			BusinessException.class).extracting("errorCode").isEqualTo(DiaryErrorCode.UNAUTHORIZED_ACCESS);

		verify(cropService).getCropById(cropId);
		verify(diaryRepository).findByIdAndNotDeleted(diaryId);
		verify(mockDiary, never()).softDelete();
	}

	// Helper methods
	private Crop createMockCrop(Long cropId, Long userId) {
		Crop mockCrop = mock(Crop.class);
		given(mockCrop.getId()).willReturn(cropId);
		given(mockCrop.getUserId()).willReturn(userId);
		given(mockCrop.getCropAlias()).willReturn("테스트작물");
		return mockCrop;
	}

	private Diary createMockDiary(Long diaryId, Long cropId) {
		Diary mockDiary = mock(Diary.class);
		Crop mockCrop = createMockCrop(cropId, 1L);

		given(mockDiary.getId()).willReturn(diaryId);
		given(mockDiary.getTitle()).willReturn("테스트 일기");
		given(mockDiary.getContent()).willReturn("일기 내용입니다.");
		given(mockDiary.getImageUrl()).willReturn("[\"image1.jpg\"]");
		given(mockDiary.getCrop()).willReturn(mockCrop);
		given(mockDiary.getCreatedAt()).willReturn(LocalDateTime.now());
		given(mockDiary.getUpdatedAt()).willReturn(LocalDateTime.now());

		return mockDiary;
	}
}
