package com.example.tium.user.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.crop.dto.response.CropResponse;
import com.example.tium.crop.service.CropService;
import com.example.tium.user.dto.request.ModifyProfileRequest;
import com.example.tium.user.dto.request.PasswordRequest;
import com.example.tium.user.dto.response.ProfileResponse;
import com.example.tium.user.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/me")
@RequiredArgsConstructor
public class UserController implements UserApi {

	private final UserService userService;
	private final CropService cropService;

	@GetMapping
	public ResponseEntity<ApiResponse<ProfileResponse>> getProfile(
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		ProfileResponse response = userService.getProfile(principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("프로필 조회에 성공하였습니다.", response));
	}

	@PutMapping
	public ResponseEntity<ApiResponse<Void>> modifyProfile(
		@Valid @RequestBody ModifyProfileRequest request,
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		userService.modifyProfile(request, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("프로필 수정에 성공하였습니다."));
	}

	@DeleteMapping
	public ResponseEntity<ApiResponse<Void>> deleteUser(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@CookieValue(value = "accessToken", required = false) String accessToken) {
		userService.deleteUser(accessToken, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("회원탈퇴가 완료되었습니다."));
	}

	@PostMapping("/match/password")
	public ResponseEntity<ApiResponse<Boolean>> matchPassword(
		@Valid @RequestBody PasswordRequest request,
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		boolean result = userService.equalsPassword(request, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("비밀번호 일치 검증이 완료되었습니다.", result));
	}

	@PostMapping("password")
	public ResponseEntity<ApiResponse<Void>> changePassword(
		@Valid @RequestBody PasswordRequest request,
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		userService.changePassword(request, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("비밀번호 변경이 완료되었습니다."));
	}

	@GetMapping("/harvested")
	public ResponseEntity<ApiResponse<List<CropResponse>>> getAllHarvestedCrops(
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		List<CropResponse> response = cropService.getAllHarvestedCrops(principal.getUserId(), "HARVESTED");
		return ResponseEntity.ok(ApiResponse.success("수확된 작물 목록이 조회되었습니다.", response));
	}
}
