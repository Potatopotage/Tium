package com.example.tium.recommend.dto.response;

public record CropRecommendResponse(
	Long cropRefId,
	String nickname,
	Double score
) {
}
