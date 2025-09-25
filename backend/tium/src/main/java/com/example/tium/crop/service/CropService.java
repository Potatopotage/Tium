package com.example.tium.crop.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.crop.dto.request.CropRequest;
import com.example.tium.crop.dto.request.CropUpdateRequest;
import com.example.tium.crop.dto.response.CropResponse;
import com.example.tium.crop.dto.response.CropSicknessResponse;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.exception.CropErrorCode;
import com.example.tium.crop.repository.CropRefRepository;
import com.example.tium.crop.repository.CropRepository;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.recommend.entity.Survey;
import com.example.tium.recommend.repository.SurveyRepository;
import com.example.tium.user.entity.User;
import com.example.tium.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class CropService {

	private final CropRepository cropRepository;
	private final FarmRepository farmRepository;
	private final UserRepository userRepository;
	private final CropRefRepository cropRefRepository;
	private final SurveyRepository surveyRepository;

	private final CropCategoryService cropCategoryService;

	private final RestClient restClientYolo;

	@Transactional
	public void createCrop(Long userId, Long farmId, CropRequest request) {
		Farm farm = farmRepository.findById(farmId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.FARM_NOT_FOUND));

		User user = userRepository.findById(userId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.USER_NOT_FOUND));

		CropRef cropRef = cropRefRepository.findById(request.cropRefId())
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_REF_NOT_FOUND));

		Crop crop = Crop.builder()
			.plantingDate(request.plantingDate())
			.harvestDate(request.plantingDate().plusWeeks(cropRef.getGrowthPeriod()))
			.cropStatus(request.cropStatus() != null ? request.cropStatus() : "PROGRESS")
			.cropAlias(request.cropAlias())
			.farm(farm)
			.user(user)
			.cropRef(cropRef)
			.build();

		if (request.surveyId() != null) {
			Survey survey = surveyRepository.findById(request.surveyId())
				.orElseThrow(() -> new BusinessException(CropErrorCode.SURVEY_NOT_FOUND));
			survey.updateCropRef(cropRef);
		}

		cropRepository.save(crop);
	}

	public CropResponse getCropByIdAndFarm(Long userId, Long farmId, Long cropId) {
		Crop crop = cropRepository.findByIdAndFarmIdActive(cropId, farmId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));

		validateCropOwnership(crop, userId);

		return CropResponse.from(crop,
			cropCategoryService.getCropCategories(cropRefRepository.findById(crop.getCropRefId())
				.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_ACCESS_DENIED))));
	}

	public List<CropResponse> getCropsByUserAndFarm(Long userId, Long farmId) {
		if (!farmRepository.existsById(farmId)) {
			throw new BusinessException(CropErrorCode.FARM_NOT_FOUND);
		}

		List<Crop> crops = cropRepository.findByUserIdAndFarmIdActive(userId, farmId);
		List<CropResponse> cropResponses = new ArrayList<>();
		for (Crop crop : crops) {
			cropResponses.add(CropResponse.from(crop,
				cropCategoryService.getCropCategories(cropRefRepository.findById(crop.getCropRefId())
					.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND)))));
		}
		return cropResponses;
	}

	public List<CropResponse> getCropsByStatusAndUserFarm(Long userId, Long farmId, String status) {
		if (!farmRepository.existsById(farmId)) {
			throw new BusinessException(CropErrorCode.FARM_NOT_FOUND);
		}

		validateCropStatus(status);

		List<Crop> crops = cropRepository.findByUserIdAndCropStatusAndFarmIdActive(userId, status, farmId);
		List<CropResponse> cropResponses = new ArrayList<>();
		for (Crop crop : crops) {
			cropResponses.add(CropResponse.from(crop,
				cropCategoryService.getCropCategories(cropRefRepository.findById(crop.getCropRefId())
					.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND)))));
		}
		return cropResponses;
	}

	public List<CropResponse> getAllHarvestedCrops(Long userId, String status) {
		List<Crop> crops = cropRepository.findByCropStatus(userId, status);
		List<CropResponse> cropResponses = new ArrayList<>();
		for (Crop crop : crops) {
			cropResponses.add(CropResponse.from(crop,
				cropCategoryService.getCropCategories(cropRefRepository.findById(crop.getCropRefId())
					.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND)))));
		}
		return cropResponses;
	}

	@Transactional
	public void updateCrop(Long userId, Long farmId, Long cropId, CropUpdateRequest request) {
		Crop crop = cropRepository.findByIdAndFarmIdActive(cropId, farmId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));

		validateCropOwnership(crop, userId);

		if (request.cropStatus() != null) {
			validateCropStatus(request.cropStatus());
		}

		crop.updateInfo(request.plantingDate(), request.harvestDate(), request.cropStatus(), request.cropAlias());

		cropRepository.save(crop);
	}

	@Transactional
	public void updateCropStatus(Long userId, Long farmId, Long cropId, String newStatus) {
		Crop crop = cropRepository.findByIdAndFarmIdActive(cropId, farmId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));

		validateCropOwnership(crop, userId);
		validateCropStatus(newStatus);

		if ("HARVESTED".equals(crop.getCropStatus()) && !"HARVESTED".equals(newStatus)) {
			throw new BusinessException(CropErrorCode.CROP_ALREADY_HARVESTED);
		}

		crop.updateStatus(newStatus);
		cropRepository.save(crop);
	}

	@Transactional
	public void deleteCrop(Long userId, Long farmId, Long cropId) {
		Crop crop = cropRepository.findByIdAndFarmIdActive(cropId, farmId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));

		validateCropOwnership(crop, userId);

		crop.softDelete();
		cropRepository.save(crop);
	}

	@Transactional
	public void deleteCrops(Long userId, Long farmId, List<Long> cropIds) {
		if (cropIds.isEmpty()) {
			throw new BusinessException(CropErrorCode.INVALID_CROP_IDS);
		}

		List<Crop> crops = cropRepository.findByIdsAndFarmIdActive(cropIds, farmId);

		if (crops.size() != cropIds.size()) {
			throw new BusinessException(CropErrorCode.CROP_NOT_FOUND);
		}
		for (Crop crop : crops) {
			validateCropOwnership(crop, userId);
		}

		crops.forEach(Crop::softDelete);
		cropRepository.saveAll(crops);
	}

	public Crop getCropById(Long cropId) {
		return cropRepository.findById(cropId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));
	}

	public void validateCropOwnership(Long cropId, Long userId) {
		Crop crop = cropRepository.findById(cropId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));
		validateCropOwnership(crop, userId);
	}

	@Transactional
	public void createRecommendedCrop(Long userId, Long farmId, Long surveyId, CropRequest request) {
		createCrop(userId, farmId, request);

		Survey survey = surveyRepository.findById(surveyId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.SURVEY_NOT_FOUND));

		CropRef cropRef = cropRefRepository.findById(request.cropRefId())
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_REF_NOT_FOUND));

		survey.updateCropRef(cropRef);
	}

	public CropSicknessResponse classificateCropSickness(Long userId, Long farmId, Long cropId,
		MultipartFile image) {
		validateCropOwnership(cropId, userId);

		try {
			Resource fileResource = new ByteArrayResource(image.getBytes()) {
				@Override
				public String getFilename() {
					return image.getOriginalFilename();
				}
			};
			MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
			body.add("file", fileResource);

			return restClientYolo.post()
				.uri("/detect")
				.contentType(MediaType.MULTIPART_FORM_DATA)
				.body(body)
				.retrieve()
				.body(CropSicknessResponse.class);
		} catch (IOException e) {
			throw new BusinessException(CropErrorCode.CONVERSION_FAILED);
		}
	}

	private void validateCropOwnership(Crop crop, Long userId) {
		if (!crop.getUserId().equals(userId)) {
			throw new BusinessException(CropErrorCode.CROP_ACCESS_DENIED);
		}
	}

	private void validateCropStatus(String status) {
		List<String> validStatuses = List.of("PROGRESS", "SICK", "HARVESTED");
		if (!validStatuses.contains(status)) {
			throw new BusinessException(CropErrorCode.INVALID_CROP_STATUS);
		}
	}
}
