package com.example.tium.auth.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.auth.dto.request.DuplicateEmailRequest;
import com.example.tium.auth.dto.request.LoginRequest;
import com.example.tium.auth.dto.request.RefreshTokenRequest;
import com.example.tium.auth.dto.request.SignupRequest;
import com.example.tium.auth.dto.response.LoginResponse;
import com.example.tium.auth.dto.response.RefreshTokenResponse;
import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@Tag(name = "인증", description = "회원가입, 로그인, 로그아웃, 토큰 관리 API")
public interface AuthApi {

	@Operation(summary = "회원가입", description = "새로운 사용자를 등록합니다.")
	ResponseEntity<ApiResponse<Void>> signup(@Valid @RequestBody SignupRequest request);

	@Operation(summary = "로그인", description = "이메일과 비밀번호로 로그인합니다.")
	ResponseEntity<ApiResponse<LoginResponse>> signin(
		@Valid @RequestBody LoginRequest request,
		HttpServletResponse response);

	@Operation(summary = "토큰 갱신", description = "Refresh Token을 사용하여 Access Token을 갱신합니다.")
	ResponseEntity<ApiResponse<RefreshTokenResponse>> refreshToken(
		@Valid @RequestBody RefreshTokenRequest request,
		HttpServletResponse response);

	@Operation(summary = "로그아웃", description = "현재 로그인된 사용자를 로그아웃합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<Void>> logout(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(hidden = true) @CookieValue(value = "accessToken", required = false) String accessToken,
		HttpServletResponse response);

	@Operation(summary = "이메일 중복 확인", description = "회원가입 전 이메일 중복 여부를 확인합니다.")
	ResponseEntity<ApiResponse<Boolean>> validateEmail(@Valid @RequestBody DuplicateEmailRequest request);
}
