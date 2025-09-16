package com.example.tium.crop.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CropRefRequest(
	@NotBlank(message = "카테고리는 필수입니다.")
	@Size(max = 32, message = "카테고리는 32자 이하여야 합니다.")
	String category,

	@NotBlank(message = "작물 종은 필수입니다.")
	@Size(max = 64, message = "작물 종은 64자 이하여야 합니다.")
	String species
) {
}
