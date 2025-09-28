package com.example.tium.recommend.service;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.util.JsonConverter;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.exception.CropErrorCode;
import com.example.tium.crop.repository.CropCategoryRepository;
import com.example.tium.crop.repository.CropRepository;
import com.example.tium.crop.service.CropService;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.exception.FarmErrorCode;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.recommend.dto.request.CropRecommendRequest;
import com.example.tium.recommend.dto.request.TaskRecommendRequest;
import com.example.tium.recommend.dto.response.CropRecommendListResponse;
import com.example.tium.recommend.dto.response.RagChecklistResponse;
import com.example.tium.recommend.dto.response.TaskRecommendResponse;
import com.example.tium.recommend.entity.Survey;
import com.example.tium.recommend.exception.RecommendErrorCode;
import com.example.tium.recommend.repository.SurveyRepository;
import com.example.tium.recommend.vo.RecommendedContent;
import com.example.tium.task.repository.TaskRepository;
import com.example.tium.task.vo.Content;
import com.example.tium.weather.service.WeatherService;
import com.fasterxml.jackson.core.type.TypeReference;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class RecommendService {

	private static final int RECOMMEND_COOLDOWN_HOURS = 1;
	private final SurveyRepository surveyRepository;
	private final CropCategoryRepository cropCategoryRepository;
	private final FarmRepository farmRepository;
	private final CropRepository cropRepository;
	private final TaskRepository taskRepository;
	@Qualifier("RuleBased")
	private final CropRecommendService cropRecommendService;
	private final CropService cropService;
	private final WeatherService weatherService;

	private final RestClient restClientRag;

	private final JsonConverter jsonConverter;
	private final RedisTemplate<String, Object> redisTemplate;

	private static final TypeReference<List<RecommendedContent>> CONTENT_LIST_TYPE = new TypeReference<>() {
	};

	@Transactional
	public CropRecommendListResponse recommendCrop(Long userId, Long farmId, CropRecommendRequest request) {
		validateFarmOwnership(userId, farmId);

		Survey survey = cropRecommendRequestToSurvey(request);

		surveyRepository.save(survey);

		return cropRecommendService.recommendCrop(userId, farmId, survey);
	}

	@Transactional
	public TaskRecommendResponse recommendTask(Long userId, Long cropId, TaskRecommendRequest request) {
		cropService.validateCropOwnership(cropId, userId);

		Crop crop = cropRepository.findById(cropId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));

		if (!isRecommendRequestAllowed(crop)) {
			return TaskRecommendResponse.builder()
				.date(LocalDateTime.now())
				.recommendedContents(
					jsonConverter.fromJson((String)redisTemplate.opsForValue().get("task_recommend:" + cropId),
						CONTENT_LIST_TYPE))
				.build();
		}

		LocalDate startDate = crop.getPlantingDate();
		int days = (int)ChronoUnit.DAYS.between(startDate, LocalDate.now());
		int week = days / 7 + 1;

		Map<String, Object> userData = request.userData();
		userData.put("작물", crop.getCropRef().getCropName());
		userData.put("재배 기간", week + "주차");
		userData.put("지난 작업 목록", taskRepository.findAllByCropIdOrderByWeekAsc(cropId)
			.stream()
			.map(t -> jsonConverter.fromJson(t.getContent(), CONTENT_LIST_TYPE))
			.collect(Collectors.toList()));

		Farm farm = crop.getFarm();
		userData.put("날씨", weatherService.getWeatherForecast(Double.parseDouble(farm.getLatitude().toString()),
			Double.parseDouble(farm.getLongitude().toString())));

		RagChecklistResponse rawContents = restClientRag.post()
			.uri("/rag/checklist")
			.contentType(MediaType.APPLICATION_JSON)
			.body(Map.of("user_data", userData))
			.retrieve()
			.body(RagChecklistResponse.class);

		List<RecommendedContent> recommendedContents = rawContents.checklist()
			.stream()
			.map(r -> new RecommendedContent(
				false,
				r.get("task"),
				r.get("comment")
			))
			.collect(Collectors.toList());
		String json = jsonConverter.toJson(recommendedContents);

		redisTemplate.opsForValue()
			.set("task_recommend:" + cropId, json, RECOMMEND_COOLDOWN_HOURS * 3600000, TimeUnit.MILLISECONDS);

		crop.updateLastRecommendTime();
		return TaskRecommendResponse.builder()
			.date(LocalDateTime.now())
			.recommendedContents(recommendedContents)
			.build();
	}

	public void updateAddedFieldFromRecommendedContent(Long cropId, List<Content> contents) {
		String redisKey = "task_recommend:" + cropId;
		if (!redisTemplate.hasKey(redisKey)) {
			return;
		}

		// 최근에 새로 추가된 Task가 추천 목록에 있던 것이라면 added 항목을 true로 변경
		String rawRecommendedContents = (String)redisTemplate.opsForValue().get(redisKey);
		List<RecommendedContent> modifiedContents = jsonConverter.fromJson(rawRecommendedContents, CONTENT_LIST_TYPE)
			.stream().map(r -> {
				Content lastContent = contents.get(contents.size() - 1);
				if (r.getTask().equals(lastContent.getText())) {
					return new RecommendedContent(true, r.getTask(), r.getComment());
				}
				return r;
			}).toList();
		String jsonContent = jsonConverter.toJson(modifiedContents);

		// 추천 쿨타임을 다시 계산하여 Redis에 저장된 정보 수정
		Crop crop = cropRepository.findById(cropId)
			.orElseThrow(() -> new BusinessException(CropErrorCode.CROP_NOT_FOUND));
		long secondDiff = Duration.between(crop.getLastTaskRecommendTime(), LocalDateTime.now()).toMillis();

		redisTemplate.delete(redisKey);
		redisTemplate.opsForValue()
			.set(redisKey, jsonContent, RECOMMEND_COOLDOWN_HOURS * 3600000 - secondDiff, TimeUnit.MILLISECONDS);
	}

	public boolean isRecommendRequestAllowed(Crop crop) {
		LocalDateTime lastRecommendDate = crop.getLastTaskRecommendTime();

		if (lastRecommendDate == null) {
			return true;
		}

		LocalDateTime cooldownEndTime = lastRecommendDate.plusHours(RECOMMEND_COOLDOWN_HOURS);
		LocalDateTime now = LocalDateTime.now();

		return now.isAfter(cooldownEndTime);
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
		if (frequency.equals("주 1회 미만")) {
			expectedVisitFrequencyPerWeek = 1;
		} else if (frequency.equals("주 1~2회")) {
			expectedVisitFrequencyPerWeek = 3;
		} else if (frequency.equals("주 3~4회")) {
			expectedVisitFrequencyPerWeek = 5;
		} else if (frequency.equals("거의 매일")) {
			expectedVisitFrequencyPerWeek = 7;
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
