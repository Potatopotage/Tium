package com.example.tium.crop.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.util.MinioImageUtil;
import com.example.tium.crop.dto.request.CropRefRequest;
import com.example.tium.crop.dto.response.CropRefResponse;
import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.exception.CropErrorCode;
import com.example.tium.crop.repository.CropRefRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class CropRefService {

	private final CropRefRepository cropRefRepository;
	private final CropCategoryService cropCategoryService;
	private final MinioImageUtil minioImageUtil;

	public List<CropRefResponse> getAllCropRefs() {
		List<CropRef> cropRefs = cropRefRepository.findAll();
		List<CropRefResponse> cropRefResponses = new ArrayList<>();
		for (CropRef cropRef : cropRefs) {
			cropRefResponses.add(CropRefResponse.from(cropRef, cropCategoryService.getCropCategories(cropRef)));
		}
		return cropRefResponses;
	}

	@Transactional
	public void createCropRef(CropRefRequest request) {
		String imageUrl = null;
		if (request.imageUrl() != null && !request.imageUrl().isEmpty()) {
			imageUrl = minioImageUtil.uploadImage(request.imageUrl());
		}

		CropRef cropRef = CropRef.builder()
			.categories(request.categories())
			.cropName(request.cropName())
			.sowingTime(request.sowingTime())
			.growthPeriod(request.growthPeriod())
			.difficulty(request.difficulty())
			.visitCycle(request.visitCycle())
			.imageUrl(imageUrl)
			.build();

		cropRefRepository.save(cropRef);
	}

	@Transactional
	public void updateCropRef(Long cropRefId, CropRefRequest request) {
		CropRef cropRef = cropRefRepository.findById(cropRefId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_REF_NOT_FOUND));

		String imageUrl = cropRef.getImageUrl(); // 기존 이미지 URL 유지

		// 새 이미지가 제공된 경우에만 이미지 업데이트
		if (request.imageUrl() != null && !request.imageUrl().isEmpty()) {
			// 기존 이미지 삭제 (URL이 있는 경우)
			if (cropRef.getImageUrl() != null && !cropRef.getImageUrl().isEmpty()) {
				minioImageUtil.deleteImageByUrl(cropRef.getImageUrl());
			}
			// 새 이미지 업로드
			imageUrl = minioImageUtil.uploadImage(request.imageUrl());
		}

		cropRef.updateCropRef(
			request.categories(),
			request.cropName(),
			request.sowingTime(),
			request.growthPeriod(),
			request.difficulty(),
			request.visitCycle(),
			imageUrl
		);
	}

	@Transactional
	public void deleteCropRef(Long cropRefId) {
		CropRef cropRef = cropRefRepository.findById(cropRefId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_REF_NOT_FOUND));

		// 이미지가 있는 경우 삭제
		if (cropRef.getImageUrl() != null && !cropRef.getImageUrl().isEmpty()) {
			minioImageUtil.deleteImageByUrl(cropRef.getImageUrl());
		}

		cropRefRepository.delete(cropRef);
	}
}
