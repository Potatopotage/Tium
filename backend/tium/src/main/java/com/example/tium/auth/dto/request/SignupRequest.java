package com.example.tium.auth.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record SignupRequest(
	@NotBlank(message = "이메일은 필수입니다.")
	@Email(message = "올바른 이메일 형식이 아닙니다.")
	String email,

	@NotBlank(message = "비밀번호는 필수입니다.")
	@Pattern(regexp = "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]{8,}$",
		message = "비밀번호는 문자+숫자+특수문자 포함 8자 이상이어야 합니다.")
	String password,

	@NotBlank(message = "닉네임은 필수입니다.")
	String nickname,

	@NotBlank(message = "성별은 필수입니다.")
	@Pattern(regexp = "^([MF])$", message = "성별은 M 또는 F만 가능합니다.")
	String gender
) {
}
