package com.example.tium.recommend.dto.request;

import java.util.Map;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

public record TaskRecommendRequest(
	@NotNull
	@Schema(description = "정보")
	Map<String, Object> userData
) {
}
