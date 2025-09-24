package com.example.tium.recommend.dto.response;

import lombok.Builder;

@Builder
public record CropRecommendResponse(
	Long cropRefId,
	String nickname,
	Double score
) {
}
