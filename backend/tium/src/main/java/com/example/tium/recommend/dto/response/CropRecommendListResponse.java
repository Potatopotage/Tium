package com.example.tium.recommend.dto.response;

import java.util.List;

import lombok.Builder;

@Builder
public record CropRecommendListResponse(
	Long surveyId,
	List<CropRecommendResponse> cropRecommends
) {
}
