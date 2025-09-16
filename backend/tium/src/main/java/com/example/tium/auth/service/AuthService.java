package com.example.tium.auth.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.auth.dto.request.DuplicateEmailRequest;
import com.example.tium.auth.dto.request.LoginRequest;
import com.example.tium.auth.dto.request.RefreshTokenRequest;
import com.example.tium.auth.dto.request.SignupRequest;
import com.example.tium.auth.dto.response.LoginResponse;
import com.example.tium.auth.dto.response.RefreshTokenResponse;
import com.example.tium.auth.exception.AuthErrorCode;
import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.security.JwtTokenProvider;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;
import com.example.tium.user.service.UserService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthService {

	private final UserService userService;
	private final JwtTokenProvider jwtTokenProvider;

	@Transactional
	public void signup(SignupRequest request) {
		Gender gender = Gender.valueOf(request.gender());
		User user = userService.createUser(request.email(), request.password(), request.nickname(), gender);
	}

	@Transactional
	public LoginResponse signin(LoginRequest request) {
		// UserService를 통해 사용자 조회
		User user = userService.findActiveUserByEmail(request.email())
			.orElseThrow(() -> new BusinessException(AuthErrorCode.USER_NOT_FOUND_FOR_AUTH));

		// UserService를 통해 비밀번호 검증
		if (!userService.validatePassword(user, request.password())) {
			throw new BusinessException(AuthErrorCode.INVALID_PASSWORD);
		}

		String refreshToken = jwtTokenProvider.createRefreshToken(String.valueOf(user.getId()));
		return new LoginResponse(refreshToken);
	}

	@Transactional
	public RefreshTokenResponse refreshToken(RefreshTokenRequest request) {
		if (!jwtTokenProvider.validateRefreshToken(request.refreshToken())) {
			throw new BusinessException(AuthErrorCode.INVALID_REFRESH_TOKEN);
		}

		String userId = jwtTokenProvider.getUserId(request.refreshToken());

		// 기존 Refresh Token 무효화
		jwtTokenProvider.invalidateRefreshToken(userId);

		// 새 Refresh Token 발급
		String newRefreshToken = jwtTokenProvider.createRefreshToken(userId);

		return new RefreshTokenResponse(newRefreshToken);
	}

	@Transactional
	public void logout(String accessToken, String userId) {
		// Access Token 블랙리스트 추가
		jwtTokenProvider.addToBlacklist(accessToken);

		// Refresh Token 무효화
		jwtTokenProvider.invalidateRefreshToken(userId);
	}

	public String createAccessToken(String userId) {
		return jwtTokenProvider.createAccessToken(userId, "USER");
	}

	public String getUserIdFromRefreshToken(String refreshToken) {
		return jwtTokenProvider.getUserId(refreshToken);
	}

	public boolean validateEmail(DuplicateEmailRequest request) {
		return userService.validateDupleEmail(request.email());
	}
}
