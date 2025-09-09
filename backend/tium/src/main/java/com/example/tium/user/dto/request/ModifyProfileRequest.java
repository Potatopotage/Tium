package com.example.tium.user.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record ModifyProfileRequest(
	@NotBlank(message = "닉네임은 필수입니다.")
	String nickname,

	Integer age,

	@NotBlank(message = "성별은 필수입니다.")
	@Pattern(regexp = "^([MF])$", message = "성별은 M 또는 F만 가능합니다.")
	String gender,

	String address
) {
}
