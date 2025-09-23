package com.example.tium.crop.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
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
		CropRef cropRef = CropRef.builder()
			.categories(request.categories())
			.cropName(request.cropName())
			.sowingTime(request.sowingTime())
			.growthPeriod(request.growthPeriod())
			.difficulty(request.difficulty())
			.visitCycle(request.visitCycle())
			.build();

		cropRefRepository.save(cropRef);
	}

	@Transactional
	public void updateCropRefImage(Long cropRefId, String imageUrl) {
		CropRef cropRef = cropRefRepository.findById(cropRefId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));

		cropRef.updateImageUrl(imageUrl);
	}
}
