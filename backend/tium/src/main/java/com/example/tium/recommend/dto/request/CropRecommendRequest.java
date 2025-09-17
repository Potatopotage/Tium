package com.example.tium.recommend.dto.request;

import java.util.List;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CropRecommendRequest(
	@Schema(description = "선호 재배 기간", example = "3개월 내외")
	@NotBlank
	String period,

	@Schema(description = "선호 카테고리", example = "[\"국/찌개 재료\", \"밥/죽/빵 재료\"]")
	@NotNull
	List<String> preferredCrops,

	@Schema(description = "선호 카테고리", example = "[]")
	@NotNull
	List<String> dislikedCrops,

	@Schema(description = "선호 재배 기간", example = "중")
	@NotBlank
	String difficulty,

	@Schema(description = "선호 재배 기간", example = "친구와 함께")
	@NotBlank
	String companion,

	@Schema(description = "선호 재배 기간", example = "주 1~2회")
	@NotBlank
	String frequency
) {
}
