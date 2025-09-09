package com.example.tium.user.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.user.dto.request.ModifyProfileRequest;
import com.example.tium.user.dto.response.ProfileResponse;
import com.example.tium.user.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/me")
@RequiredArgsConstructor
public class UserController {

	private final UserService userService;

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
}
