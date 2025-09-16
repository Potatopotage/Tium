package com.example.tium.auth.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.auth.dto.request.DuplicateEmailRequest;
import com.example.tium.auth.dto.request.LoginRequest;
import com.example.tium.auth.dto.request.RefreshTokenRequest;
import com.example.tium.auth.dto.request.SignupRequest;
import com.example.tium.auth.dto.response.LoginResponse;
import com.example.tium.auth.dto.response.RefreshTokenResponse;
import com.example.tium.auth.service.AuthService;
import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController implements AuthApi {
	private final AuthService authService;
	@Value("${app.cookie-secure}")
	private boolean cookieSecure;

	@PostMapping("/signup")
	public ResponseEntity<ApiResponse<Void>> signup(
		@Valid @RequestBody SignupRequest request) {
		authService.signup(request);
		return ResponseEntity.ok(ApiResponse.success("회원가입이 완료되었습니다."));
	}

	@PostMapping("/signin")
	public ResponseEntity<ApiResponse<LoginResponse>> signin(
		@Valid @RequestBody LoginRequest request,
		HttpServletResponse response) {

		LoginResponse loginResponse = authService.signin(request);

		String refreshToken = loginResponse.refreshToken();
		Cookie accessTokenCookie = createAccessTokenCookie(refreshToken);

		response.addCookie(accessTokenCookie);

		return ResponseEntity.ok(ApiResponse.success("로그인에 성공하였습니다.", loginResponse));
	}

	@PostMapping("/refresh")
	public ResponseEntity<ApiResponse<RefreshTokenResponse>> refreshToken(
		@Valid @RequestBody RefreshTokenRequest request,
		HttpServletResponse response) {

		RefreshTokenResponse refreshResponse = authService.refreshToken(request);

		String refreshToken = refreshResponse.refreshToken();
		Cookie accessTokenCookie = createAccessTokenCookie(refreshToken);

		response.addCookie(accessTokenCookie);

		return ResponseEntity.ok(ApiResponse.success("토큰 갱신에 성공하였습니다.", refreshResponse));
	}

	@PostMapping("/logout")
	public ResponseEntity<ApiResponse<Void>> logout(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@CookieValue(value = "accessToken", required = false) String accessToken,
		HttpServletResponse response) {

		if (accessToken != null) {
			authService.logout(accessToken, String.valueOf(principal.getUserId()));
		}

		// 쿠키 삭제
		Cookie cookie = new Cookie("accessToken", null);
		cookie.setMaxAge(0);
		cookie.setPath("/");
		response.addCookie(cookie);

		return ResponseEntity.ok(ApiResponse.success("로그아웃에 성공하였습니다."));
	}

	@PostMapping("/duplicate/email")
	public ResponseEntity<ApiResponse<Boolean>> validateEmail(
		@Valid @RequestBody DuplicateEmailRequest request) {
		boolean result = authService.validateEmail(request);
		return ResponseEntity.ok(ApiResponse.success("이메일 중복 검증이 완료되었습니다.", result));
	}

	private Cookie createAccessTokenCookie(String refreshToken) {
		String newAccessToken = authService.createAccessToken(
			authService.getUserIdFromRefreshToken(refreshToken)
		);

		Cookie accessTokenCookie = new Cookie("accessToken", newAccessToken);
		accessTokenCookie.setHttpOnly(true);
		accessTokenCookie.setSecure(cookieSecure);
		accessTokenCookie.setPath("/");
		accessTokenCookie.setMaxAge(30 * 60);

		return accessTokenCookie;
	}
}
