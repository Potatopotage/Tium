package com.example.tium.crop.dto.request;

import java.time.LocalDate;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record CropRequest(
	@NotNull(message = "심은 날짜는 필수입니다.")
	LocalDate plantingDate,

	LocalDate harvestDate,

	@Size(max = 20, message = "작물 상태는 20자 이하여야 합니다.")
	String cropStatus,

	@Size(max = 50, message = "작물 별명은 50자 이하여야 합니다.")
	String cropAlias,

	@NotNull(message = "작물 참조 ID는 필수입니다.")
	Long cropRefId,

	Long surveyId
) {
}
