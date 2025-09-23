package com.example.tium.crop.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CropSicknessRequest(
	@NotBlank(message = "이미지가 존재해야 합니다.")
	@Pattern(
		regexp = "^data:image/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$",
		message = "올바른 Base64 이미지 형식이 아닙니다."
	)
	@Size(max = 20000000, message = "이미지 크기가 너무 큽니다.") // 대략 15MB Base64 제한
	String image
) {
}
