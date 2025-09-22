package com.example.tium.recommend.dto.response;

import java.util.List;

public record CropRecommendListResponse(
	Long surveyId,
	List<CropRecommendResponse> cropRecommends
) {
}
