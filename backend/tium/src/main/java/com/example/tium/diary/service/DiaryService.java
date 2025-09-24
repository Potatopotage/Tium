package com.example.tium.diary.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.util.JsonConverter;
import com.example.tium.common.util.MinioImageUtil;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.service.CropService;
import com.example.tium.diary.dto.request.DiaryRequest;
import com.example.tium.diary.dto.response.DiaryListResponse;
import com.example.tium.diary.dto.response.DiaryResponse;
import com.example.tium.diary.entity.Diary;
import com.example.tium.diary.exception.DiaryErrorCode;
import com.example.tium.diary.repository.DiaryRepository;
import com.fasterxml.jackson.core.type.TypeReference;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DiaryService {

	private static final TypeReference<List<String>> STRING_LIST_TYPE = new TypeReference<>() {
	};

	private final DiaryRepository diaryRepository;
	private final CropService cropService;
	private final JsonConverter converter;
	private final MinioImageUtil minioImageUtil;

	@Transactional
	public void createDiary(Long cropId, DiaryRequest request, Long userId) {
		Crop crop = validateCropAccess(cropId, userId);

		List<String> imageUrls = uploadImages(request.images());

		Diary diary = Diary.builder()
			.crop(crop)
			.title(request.title())
			.content(request.content())
			.imageUrlJson(imageUrls.isEmpty() ? null : converter.toJson(imageUrls))
			.build();

		diaryRepository.save(diary);
	}

	public DiaryResponse getDiary(Long cropId, Long diaryId, Long userId) {
		validateCropAccess(cropId, userId);

		Diary diary = diaryRepository.findByIdAndNotDeleted(diaryId)
			.orElseThrow(() -> new BusinessException(DiaryErrorCode.DIARY_NOT_FOUND));

		validateDiaryBelongsToCrop(diary, cropId);
		List<String> imageUrls =
			diary.getImageUrl() == null ? null : converter.fromJson(diary.getImageUrl(), STRING_LIST_TYPE);

		if (imageUrls != null) {
			List<String> presignedUrls = new ArrayList<>();

			for (String imageUrl : imageUrls) {
				presignedUrls.add(minioImageUtil.generatePresignedUrl(imageUrl, 168));
			}
			return DiaryResponse.builder()
				.id(diary.getId())
				.title(diary.getTitle())
				.content(diary.getContent())
				.imageUrl(presignedUrls)
				.cropId(cropId)
				.cropAlias(diary.getCrop().getCropAlias())
				.createdAt(diary.getCreatedAt())
				.updatedAt(diary.getUpdatedAt())
				.build();
		} else {
			return DiaryResponse.builder()
				.id(diary.getId())
				.title(diary.getTitle())
				.content(diary.getContent())
				.imageUrl(null)
				.cropId(cropId)
				.cropAlias(diary.getCrop().getCropAlias())
				.createdAt(diary.getCreatedAt())
				.updatedAt(diary.getUpdatedAt())
				.build();
		}

	}

	public DiaryListResponse getDiariesByCrop(Long cropId, Long userId) {
		validateCropAccess(cropId, userId);

		List<Diary> diaries = diaryRepository.findByCropIdAndNotDeleted(cropId);
		List<DiaryResponse> diaryResponses = new ArrayList<>();

		for (Diary diary : diaries) {
			List<String> imageUrls =
				diary.getImageUrl() == null ? null : converter.fromJson(diary.getImageUrl(), STRING_LIST_TYPE);

			if (imageUrls != null) {
				List<String> presignedUrls = new ArrayList<>();

				for (String imageUrl : imageUrls) {
					presignedUrls.add(minioImageUtil.generatePresignedUrl(imageUrl, 168));
				}
				diaryResponses.add(DiaryResponse.builder()
					.id(diary.getId())
					.title(diary.getTitle())
					.content(diary.getContent())
					.imageUrl(presignedUrls)
					.cropId(cropId)
					.cropAlias(diary.getCrop().getCropAlias())
					.createdAt(diary.getCreatedAt())
					.updatedAt(diary.getUpdatedAt())
					.build());
			} else {
				diaryResponses.add(DiaryResponse.builder()
					.id(diary.getId())
					.title(diary.getTitle())
					.content(diary.getContent())
					.imageUrl(null)
					.cropId(cropId)
					.cropAlias(diary.getCrop().getCropAlias())
					.createdAt(diary.getCreatedAt())
					.updatedAt(diary.getUpdatedAt())
					.build());
			}
		}
		return DiaryListResponse.from(diaryResponses);
	}

	@Transactional
	public void updateDiary(Long cropId, Long diaryId, DiaryRequest request, Long userId) {
		validateCropAccess(cropId, userId);

		Diary diary = diaryRepository.findByIdAndNotDeleted(diaryId)
			.orElseThrow(() -> new BusinessException(DiaryErrorCode.DIARY_NOT_FOUND));

		validateDiaryBelongsToCrop(diary, cropId);

		deleteExistingImages(diary);

		List<String> newImageUrls = uploadImages(request.images());

		diary.updateDiary(request.title(), request.content(),
			newImageUrls.isEmpty() ? null : converter.toJson(newImageUrls));
	}

	@Transactional
	public void deleteDiary(Long cropId, Long diaryId, Long userId) {
		validateCropAccess(cropId, userId);

		Diary diary = diaryRepository.findByIdAndNotDeleted(diaryId)
			.orElseThrow(() -> new BusinessException(DiaryErrorCode.DIARY_NOT_FOUND));

		validateDiaryBelongsToCrop(diary, cropId);

		deleteExistingImages(diary);

		diary.softDelete();
	}

	private List<String> uploadImages(List<MultipartFile> images) {
		List<String> imageUrls = new ArrayList<>();
		if (images == null || images.isEmpty()) {
			return imageUrls;
		}

		for (MultipartFile image : images) {
			imageUrls.add(minioImageUtil.uploadImage(image));
		}
		return imageUrls;
	}

	private void deleteExistingImages(Diary diary) {
		if (diary.getImageUrl() == null || diary.getImageUrl().trim().isEmpty()) {
			return;
		}
		List<String> existingImageUrls = converter.fromJson(diary.getImageUrl(), STRING_LIST_TYPE);
		for (String existingImageUrl : existingImageUrls) {
			minioImageUtil.deleteImageByUrl(existingImageUrl);
		}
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
