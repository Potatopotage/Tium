package com.example.tium.user.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.crop.dto.response.CropResponse;
import com.example.tium.user.dto.request.ModifyProfileRequest;
import com.example.tium.user.dto.request.PasswordRequest;
import com.example.tium.user.dto.response.ProfileResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@Tag(name = "사용자", description = "사용자 프로필 관리 API")
public interface UserApi {

	@Operation(summary = "프로필 조회", description = "현재 로그인한 사용자의 프로필 정보를 조회합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<ProfileResponse>> getProfile(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal
	);

	@Operation(summary = "프로필 수정", description = "현재 로그인한 사용자의 프로필 정보를 수정합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<Void>> modifyProfile(
		@Valid @RequestBody ModifyProfileRequest request,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal
	);

	@Operation(summary = "회원탈퇴", description = "현재 로그인한 사용자의 계정을 삭제합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<Void>> deleteUser(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(hidden = true) @CookieValue(value = "accessToken", required = false) String accessToken
	);

	@Operation(summary = "비밀번호 일치 검증", description = "입력한 비밀번호가 현재 사용자의 비밀번호와 일치하는지 검증합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<Boolean>> matchPassword(
		@Valid @RequestBody PasswordRequest request,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal
	);

	@Operation(summary = "비밀번호 변경", description = "현재 로그인한 사용자의 비밀번호를 변경합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<Void>> changePassword(
		@Valid @RequestBody PasswordRequest request,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal
	);

	@Operation(summary = "수확된 모든 작물 조회", description = "시스템의 모든 수확된 작물을 조회합니다.")
	ResponseEntity<ApiResponse<List<CropResponse>>> getAllHarvestedCrops(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal
	);
}
