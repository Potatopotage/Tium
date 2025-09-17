package com.example.tium.recommend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Service;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.crop.exception.CropErrorCode;
import com.example.tium.crop.repository.CropCategoryRepository;
import com.example.tium.farm.exception.FarmErrorCode;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.recommend.dto.request.CropRecommendRequest;
import com.example.tium.recommend.dto.response.CropRecommendResponse;
import com.example.tium.recommend.entity.Survey;
import com.example.tium.recommend.exception.RecommendErrorCode;
import com.example.tium.recommend.repository.SurveyRepository;

import jakarta.annotation.Resource;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RecommendService {

	private final SurveyRepository surveyRepository;
	private final CropCategoryRepository cropCategoryRepository;

	@Qualifier("RuleBased")
	private final CropRecommendService cropRecommendService;
	private final FarmRepository farmRepository;

	@Transactional
	public List<CropRecommendResponse> recommendCrop(Long userId, Long farmId, CropRecommendRequest request) {
		validateFarmOwnership(userId, farmId);

		Survey survey = cropRecommendRequestToSurvey(request);

		surveyRepository.save(survey);

		return cropRecommendService.recommendCrop(userId, farmId, survey);
	}

	public Survey cropRecommendRequestToSurvey(CropRecommendRequest request) {
		validatePeriod(request.period());
		validateCropCategoryNames(request.preferredCrops());
		validateCropCategoryNames(request.dislikedCrops());
		validateDifficulty(request.difficulty());
		validateCompanionType(request.companion());
		validateFrequency(request.frequency());

		String period = request.period();
		int cultivationPeriodMonths = 0;
		if (period.equals("3개월 내외")) {
			cultivationPeriodMonths = 12;
		} else if (period.equals("6개월 내외")) {
			cultivationPeriodMonths = 24;
		}

		List<String> preferredCrops = request.preferredCrops();
		long preferredCropTypes = 0;
		for (String preferredCrop : preferredCrops) {
			preferredCropTypes |= (1L << (cropCategoryRepository.findByName(preferredCrop)
				.orElseThrow(() -> new BusinessException(CropErrorCode.CATEGORY_NOT_FOUND))
				.getId()));
		}

		List<String> dislikedCrops = request.dislikedCrops();
		long nonPreferredCropTypes = 0;
		for (String dislikedCrop : dislikedCrops) {
			nonPreferredCropTypes |= (1L << (cropCategoryRepository.findByName(dislikedCrop)
				.orElseThrow(() -> new BusinessException(CropErrorCode.CATEGORY_NOT_FOUND))
				.getId()));
		}

		String difficulty = request.difficulty();
		int difficultyLevel = 0;
		if (difficulty.equals("하")) {
			difficultyLevel = 1;
		} else if (difficulty.equals("중")) {
			difficultyLevel = 2;
		} else if (difficulty.equals("상")) {
			difficultyLevel = 3;
		}

		String companion = request.companion();
		int companionType = 0;
		if (companion.equals("나 홀로")) {
			companionType = 1;
		} else if (companion.equals("친구와 함께")) {
			companionType = 2;
		} else if (companion.equals("부부와 함께")) {
			companionType = 3;
		} else if (companion.equals("아이와 함께")) {
			companionType = 4;
		} else if (companion.equals("가족과 함께")) {
			companionType = 5;
		}

		String frequency = request.frequency();
		int expectedVisitFrequencyPerWeek = 0;
		if (frequency.equals("주 1~2회")) {
			expectedVisitFrequencyPerWeek = 1;
		} else if (frequency.equals("주 3~4회")) {
			expectedVisitFrequencyPerWeek = 3;
		} else if (frequency.equals("거의 매일")) {
			expectedVisitFrequencyPerWeek = 5;
		}

		return Survey.builder()
			.cultivationPeriodMonths(cultivationPeriodMonths)
			.preferredCropTypes(preferredCropTypes)
			.nonPreferredCropTypes(nonPreferredCropTypes)
			.difficultyLevel(difficultyLevel)
			.companionType(companionType)
			.expectedVisitFrequencyPerWeek(expectedVisitFrequencyPerWeek)
			.build();

	}

	public void validateFarmOwnership(Long userId, Long farmId) {
		if (!farmRepository.findById(farmId)
			.orElseThrow(() -> new BusinessException(FarmErrorCode.FARM_NOT_FOUND))
			.getUserId().equals(userId)) {
			throw new BusinessException(FarmErrorCode.FARM_ACCESS_DENIED);
		}
	}

	public void validatePeriod(String period) {
		if (!period.equals("3개월 내외")
			&& !period.equals("6개월 내외")
			&& !period.equals("상관없음")
		) {
			throw new BusinessException(RecommendErrorCode.INVALID_PERIOD);
		}
	}

	public void validateCropCategoryNames(List<String> cropCategoryNames) {
		for (String categoryName : cropCategoryNames) {
			if (!cropCategoryRepository.existsByName(categoryName)) {
				throw new BusinessException(RecommendErrorCode.INVALID_PREFERRED_CROPS);
			}
		}
	}

	public void validateDifficulty(String difficulty) {
		if (!difficulty.equals("상")
			&& !difficulty.equals("중")
			&& !difficulty.equals("하")
			&& !difficulty.equals("상관없음")
		) {
			throw new BusinessException(RecommendErrorCode.INVALID_DIFFICULTY);
		}
	}

	public void validateCompanionType(String companionType) {
		if (!companionType.equals("나 홀로")
			&& !companionType.equals("아이와 함께")
			&& !companionType.equals("가족과 함께")
			&& !companionType.equals("부부와 함께")
			&& !companionType.equals("친구와 함께")
			&& !companionType.equals("상관없음")
		) {
			throw new BusinessException(RecommendErrorCode.INVALID_COMPANION);
		}
	}

	public void validateFrequency(String frequency) {
		if (!frequency.equals("주 1회 미만")
			&& !frequency.equals("주 1~2회")
			&& !frequency.equals("주 3~4회")
			&& !frequency.equals("거의 매일")
			&& !frequency.equals("상관없음")
		) {
			throw new BusinessException(RecommendErrorCode.INVALID_FREQUENCY);
		}
	}

}
