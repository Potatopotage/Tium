package com.example.tium.crop.dto.request;

import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CropRefRequest(
	@NotNull(message = "카테고리는 필수입니다.")
	Long categories,

	@NotBlank(message = "작물 이름은 필수입니다.")
	@Size(max = 256, message = "작물 이름은 256자 이하여야 합니다.")
	String cropName,

	@NotBlank(message = "파종 시기는 필수입니다.")
	String sowingTime,

	@NotNull(message = "성장 기간은 필수입니다.")
	Integer growthPeriod,

	@NotNull(message = "난이도는 필수입니다.")
	Integer difficulty,

	@NotNull(message = "권장 방문 주기는 필수입니다.")
	Integer visitCycle,

	MultipartFile imageUrl
) {
}
