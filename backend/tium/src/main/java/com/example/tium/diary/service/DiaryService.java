package com.example.tium.diary.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.service.CropService;
import com.example.tium.diary.dto.request.DiaryRequest;
import com.example.tium.diary.dto.response.DiaryListResponse;
import com.example.tium.diary.dto.response.DiaryResponse;
import com.example.tium.diary.entity.Diary;
import com.example.tium.diary.exception.DiaryErrorCode;
import com.example.tium.diary.repository.DiaryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DiaryService {

	private final DiaryRepository diaryRepository;
	private final CropService cropService;
	private final ImageConverter converter;

	@Transactional
	public void createDiary(Long cropId, DiaryRequest request, Long userId) {
		Crop crop = validateCropAccess(cropId, userId);

		Diary diary = Diary.builder()
			.crop(crop)
			.title(request.title())
			.content(request.content())
			.imageUrlJson(request.imageUrl() == null ? null : converter.serializeImageUrls(request.imageUrl()))
			.build();

		diaryRepository.save(diary);
	}

	public DiaryResponse getDiary(Long cropId, Long diaryId, Long userId) {
		validateCropAccess(cropId, userId);

		Diary diary = diaryRepository.findByIdAndNotDeleted(diaryId)
			.orElseThrow(() -> new BusinessException(DiaryErrorCode.DIARY_NOT_FOUND));

		validateDiaryBelongsToCrop(diary, cropId);

		return DiaryResponse.builder()
			.id(diary.getId())
			.title(diary.getTitle())
			.content(diary.getContent())
			.imageUrl(diary.getImageUrl() == null ? null : converter.deserializeImageUrls(diary.getImageUrl()))
			.cropId(cropId)
			.cropAlias(diary.getCrop().getCropAlias())
			.createdAt(diary.getCreatedAt())
			.updatedAt(diary.getUpdatedAt())
			.build();
	}

	public DiaryListResponse getDiariesByCrop(Long cropId, Long userId) {
		validateCropAccess(cropId, userId);

		List<Diary> diaries = diaryRepository.findByCropIdAndNotDeleted(cropId);
		List<DiaryResponse> diaryResponses = new ArrayList<>();

		for (Diary diary : diaries) {
			diaryResponses.add(DiaryResponse.builder()
				.id(diary.getId())
				.title(diary.getTitle())
				.content(diary.getContent())
				.imageUrl(diary.getImageUrl() == null ? null : converter.deserializeImageUrls(diary.getImageUrl()))
				.cropId(cropId)
				.cropAlias(diary.getCrop().getCropAlias())
				.createdAt(diary.getCreatedAt())
				.updatedAt(diary.getUpdatedAt())
				.build());
		}
		return DiaryListResponse.from(diaryResponses);
	}

	@Transactional
	public void updateDiary(Long cropId, Long diaryId, DiaryRequest request, Long userId) {
		validateCropAccess(cropId, userId);

		Diary diary = diaryRepository.findByIdAndNotDeleted(diaryId)
			.orElseThrow(() -> new BusinessException(DiaryErrorCode.DIARY_NOT_FOUND));

		validateDiaryBelongsToCrop(diary, cropId);

		diary.updateDiary(
			request.title(),
			request.content(),
			request.imageUrl() == null ? null : converter.serializeImageUrls(request.imageUrl()));
	}

	@Transactional
	public void deleteDiary(Long cropId, Long diaryId, Long userId) {
		validateCropAccess(cropId, userId);

		Diary diary = diaryRepository.findByIdAndNotDeleted(diaryId)
			.orElseThrow(() -> new BusinessException(DiaryErrorCode.DIARY_NOT_FOUND));

		validateDiaryBelongsToCrop(diary, cropId);
		diary.softDelete();
	}

	private Crop validateCropAccess(Long cropId, Long userId) {

		Crop crop = cropService.getCropById(cropId);
		if (!crop.getUserId().equals(userId)) {
			throw new BusinessException(DiaryErrorCode.UNAUTHORIZED_ACCESS);
		}

		return crop;
	}

	private void validateDiaryBelongsToCrop(Diary diary, Long cropId) {
		if (!diary.getCrop().getId().equals(cropId)) {
			throw new BusinessException(DiaryErrorCode.UNAUTHORIZED_ACCESS);
		}
	}
}
