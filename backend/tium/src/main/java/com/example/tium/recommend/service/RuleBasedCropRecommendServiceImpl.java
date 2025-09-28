package com.example.tium.recommend.service;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.repository.CropRefRepository;
import com.example.tium.recommend.dto.response.CropRecommendListResponse;
import com.example.tium.recommend.dto.response.CropRecommendResponse;
import com.example.tium.recommend.entity.Survey;

import lombok.RequiredArgsConstructor;

@Service("RuleBased")
@RequiredArgsConstructor
public class RuleBasedCropRecommendServiceImpl implements CropRecommendService {

	// Constants
	private final Double periodScoreConstant = 40.0;
	private final Double periodDiffConstant = 3.0;

	private final Double sowingdateRatioConstant = 1.5;
	private final Double sowingdateRatioDiffConstant = 0.15;

	private final Double difficultyScoreConstant = 30.0;
	private final Double difficultyDiffConstant = 15.0;

	private final Double companionRatioAloneConstant = 0.9;
	private final Double companionRatioFriendConstant = 1.3;
	private final Double companionRatioCoupleConstant = 1.2;
	private final Double companionRatioChildrenConstant = 0.6;
	private final Double companionRatioFamilyConstant = 1.1;

	private final Double frequencyScoreConstant = 36.0;
	private final Double frequencyDiffConstant = 12.0;

	private final Double categoryPreferredScoreConstant = 55.0;
	private final Double categoryDislikedScoreConstant = -85.0;

	private final Double maxScoreConstant =
		(periodScoreConstant * sowingdateRatioConstant) + (difficultyScoreConstant * companionRatioFriendConstant)
			+ (frequencyScoreConstant)
			+ (categoryPreferredScoreConstant);

	private final CropRefRepository cropRefRepository;

	@Override
	public CropRecommendListResponse recommendCrop(Long userId, Long farmId, Survey survey) {
		List<CropRef> cropRefList = cropRefRepository.findAll();
		double[] scores = new double[cropRefList.size()];

		for (int i = 0; i < cropRefList.size(); i++) {
			CropRef cropRef = cropRefList.get(i);

			// 재배 기간 + 시기
			int periodDiff = Math.abs(cropRef.getGrowthPeriod() - survey.getCultivationPeriodMonths());
			double score1 = Math.max(0.0, periodScoreConstant - periodDiffConstant * periodDiff);

			int sowingTimeDiffMin = 123456;
			LocalDate curDate = LocalDate.now();
			int curMonth = curDate.getMonthValue();
			int curDay = curDate.getDayOfMonth();

			int curMoment = 1;
			if (curDay > 10) {
				curMoment = 2;
			}
			if (curDay > 20) {
				curMoment = 3;
			}

			for (String sowingTime : cropRef.getSowingTime().split(" ")) {
				int requiredSowingMonth = Integer.parseInt(sowingTime) / 10;
				int requiredSowingMoment = Integer.parseInt(sowingTime) % 10;
				if (requiredSowingMonth == 0) {
					sowingTimeDiffMin = 0;
					break;
				}

				int curNum = (curMoment - 1) + (curMonth - 1) * 3;
				int requiredNum = (requiredSowingMoment - 1) + (requiredSowingMonth - 1) * 3;
				int sowingTimeDiff = Math.abs(curNum - requiredNum);
				if (curNum < requiredNum) {
					sowingTimeDiff = Math.min(sowingTimeDiff, Math.abs(curNum + 36 - requiredNum));
				} else {
					sowingTimeDiff = Math.min(sowingTimeDiff, Math.abs(requiredNum + 36 - curNum));
				}

				sowingTimeDiffMin = Math.min(sowingTimeDiffMin, sowingTimeDiff);
			}

			scores[i] +=
				score1 * Math.max(0.0, sowingdateRatioConstant - sowingdateRatioDiffConstant * sowingTimeDiffMin);

			// 재배 난이도 + 누구와 함께?

			double score2 = difficultyScoreConstant;
			if (survey.getDifficultyLevel() != 0) {
				int diff = Math.abs(cropRef.getDifficulty() - survey.getDifficultyLevel());
				score2 = Math.max(0.0, difficultyScoreConstant - difficultyDiffConstant * diff);
			}

			if (survey.getCompanionType() == 0) {
				score2 *= companionRatioFriendConstant;
			} else if (survey.getCompanionType() == 1) {
				score2 *= companionRatioAloneConstant;
			} else if (survey.getCompanionType() == 2) {
				score2 *= companionRatioFriendConstant;
			} else if (survey.getCompanionType() == 3) {
				score2 *= companionRatioCoupleConstant;
			} else if (survey.getCompanionType() == 4) {
				score2 *= companionRatioChildrenConstant;
			} else if (survey.getCompanionType() == 5) {
				score2 *= companionRatioFamilyConstant;
			} else {
				// Invalid parameter
				score2 = 0;
			}

			scores[i] += score2;

			// 예상 방문 주기

			int curFrequency = (survey.getExpectedVisitFrequencyPerWeek() + 1) / 2;
			int requiredFrequency = (cropRef.getVisitCycle() + 1) / 2;
			int frequencyDiff = Math.abs(curFrequency - requiredFrequency);

			scores[i] += Math.max(0.0, frequencyScoreConstant - frequencyDiffConstant * frequencyDiff);

			// 선호 작물

			// 현재 cropRef의 카테고리가 survey.getPref에 속한다면?
			if ((cropRef.getCategories() & survey.getPreferredCropTypes()) != 0) {
				scores[i] += categoryPreferredScoreConstant;
			}

			// 비선호 작물
			if ((cropRef.getCategories() & survey.getNonPreferredCropTypes()) != 0) {
				scores[i] += categoryDislikedScoreConstant;
			}

		}

		// Top 5 선정

		List<CropRecommendResponse> cropRecommendResponse = new ArrayList<>();
		for (int i = 0; i < cropRefList.size(); i++) {
			CropRef cropRef = cropRefList.get(i);

			cropRecommendResponse.add(CropRecommendResponse.builder()
				.cropRefId(cropRef.getId())
				.nickname(cropRef.getCropName())
				.score(Math.max(0.0, scores[i] / maxScoreConstant))
				.build());
		}

		return CropRecommendListResponse.builder()
			.surveyId(survey.getId())
			.cropRecommends(cropRecommendResponse.stream()
				.sorted((a, b) -> Double.compare(b.score(), a.score()))
				.limit(5)
				.collect(Collectors.toList()))
			.build();
	}
}
