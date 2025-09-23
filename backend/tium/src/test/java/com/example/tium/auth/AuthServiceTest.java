package com.example.tium.auth;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.*;

import java.util.Optional;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

import com.example.tium.auth.dto.request.DuplicateEmailRequest;
import com.example.tium.auth.dto.request.LoginRequest;
import com.example.tium.auth.dto.request.RefreshTokenRequest;
import com.example.tium.auth.dto.request.SignupRequest;
import com.example.tium.auth.dto.response.LoginResponse;
import com.example.tium.auth.dto.response.RefreshTokenResponse;
import com.example.tium.auth.exception.AuthErrorCode;
import com.example.tium.auth.service.AuthService;
import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.security.JwtTokenProvider;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;
import com.example.tium.user.service.UserService;

@ExtendWith(MockitoExtension.class)
@DisplayName("AuthService 단위 테스트")
@MockitoSettings(strictness = Strictness.LENIENT)
public class AuthServiceTest {

	@Mock
	private UserService userService;

	@Mock
	private JwtTokenProvider jwtTokenProvider;

	@InjectMocks
	private AuthService authService;

	@Test
	@DisplayName("회원가입 성공")
	void signup_Success() {
		// given
		SignupRequest request = new SignupRequest(
			"test@example.com",
			"Password123!",
			"테스트유저",
			"M"
		);

		User mockUser = User.builder()
			.email(request.email())
			.nickname(request.nickname())
			.gender(Gender.M)
			.build();

		given(userService.createUser(eq(request.email()), eq(request.password()),
			eq(request.nickname()), eq(Gender.M)))
			.willReturn(mockUser);

		// when & then
		assertThatCode(() -> authService.signup(request))
			.doesNotThrowAnyException();

		verify(userService).createUser(request.email(), request.password(),
			request.nickname(), Gender.M);
	}

	@Test
	@DisplayName("로그인 성공")
	void signin_Success() {
		// given
		LoginRequest request = new LoginRequest("test@example.com", "Password123!");

		User mockUser = User.builder()
			.id(1L)
			.email(request.email())
			.build();

		String expectedRefreshToken = "mock.refresh.token";

		given(userService.findActiveUserByEmail(request.email()))
			.willReturn(Optional.of(mockUser));
		given(userService.validatePassword(mockUser, request.password()))
			.willReturn(true);
		given(jwtTokenProvider.createRefreshToken("1"))
			.willReturn(expectedRefreshToken);

		// when
		LoginResponse response = authService.signin(request);

		// then
		assertThat(response.refreshToken()).isEqualTo(expectedRefreshToken);

		verify(userService).findActiveUserByEmail(request.email());
		verify(userService).validatePassword(mockUser, request.password());
		verify(jwtTokenProvider).createRefreshToken("1");
	}

	@Test
	@DisplayName("로그인 실패 - 사용자 없음")
	void signin_Fail_UserNotFound() {
		// given
		LoginRequest request = new LoginRequest("notfound@example.com", "Password123!");

		given(userService.findActiveUserByEmail(request.email()))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> authService.signin(request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(AuthErrorCode.USER_NOT_FOUND_FOR_AUTH);

		verify(userService).findActiveUserByEmail(request.email());
		verify(userService, never()).validatePassword(any(), any());
	}

	@Test
	@DisplayName("로그인 실패 - 비밀번호 불일치")
	void signin_Fail_InvalidPassword() {
		// given
		LoginRequest request = new LoginRequest("test@example.com", "WrongPassword!");

		User mockUser = User.builder()
			.id(1L)
			.email(request.email())
			.build();

		given(userService.findActiveUserByEmail(request.email()))
			.willReturn(Optional.of(mockUser));
		given(userService.validatePassword(mockUser, request.password()))
			.willReturn(false);

		// when & then
		assertThatThrownBy(() -> authService.signin(request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(AuthErrorCode.INVALID_PASSWORD);

		verify(userService).findActiveUserByEmail(request.email());
		verify(userService).validatePassword(mockUser, request.password());
	}

	@Test
	@DisplayName("토큰 갱신 성공")
	void refreshToken_Success() {
		// given
		String oldRefreshToken = "old.refresh.token";
		String newRefreshToken = "new.refresh.token";
		String userId = "1";

		RefreshTokenRequest request = new RefreshTokenRequest(oldRefreshToken);

		given(jwtTokenProvider.validateRefreshToken(oldRefreshToken))
			.willReturn(true);
		given(jwtTokenProvider.getUserId(oldRefreshToken))
			.willReturn(userId);
		given(jwtTokenProvider.createRefreshToken(userId))
			.willReturn(newRefreshToken);

		// when
		RefreshTokenResponse response = authService.refreshToken(request);

		// then
		assertThat(response.refreshToken()).isEqualTo(newRefreshToken);

		verify(jwtTokenProvider).validateRefreshToken(oldRefreshToken);
		verify(jwtTokenProvider).getUserId(oldRefreshToken);
		verify(jwtTokenProvider).invalidateRefreshToken(userId);
		verify(jwtTokenProvider).createRefreshToken(userId);
	}

	@Test
	@DisplayName("토큰 갱신 실패 - 유효하지 않은 리프레시 토큰")
	void refreshToken_Fail_InvalidToken() {
		// given
		String invalidRefreshToken = "invalid.refresh.token";
		RefreshTokenRequest request = new RefreshTokenRequest(invalidRefreshToken);

		given(jwtTokenProvider.validateRefreshToken(invalidRefreshToken))
			.willReturn(false);

		// when & then
		assertThatThrownBy(() -> authService.refreshToken(request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(AuthErrorCode.INVALID_REFRESH_TOKEN);

		verify(jwtTokenProvider).validateRefreshToken(invalidRefreshToken);
		verify(jwtTokenProvider, never()).getUserId(any());
		verify(jwtTokenProvider, never()).invalidateRefreshToken(any());
		verify(jwtTokenProvider, never()).createRefreshToken(any());
	}

	@Test
	@DisplayName("로그아웃 성공")
	void logout_Success() {
		// given
		String accessToken = "access.token";
		String userId = "1";

		// when
		authService.logout(accessToken, userId);

		// then
		verify(jwtTokenProvider).addToBlacklist(accessToken);
		verify(jwtTokenProvider).invalidateRefreshToken(userId);
	}

	@Test
	@DisplayName("액세스 토큰 생성")
	void createAccessToken_Success() {
		// given
		String userId = "1";
		String expectedAccessToken = "access.token";

		given(jwtTokenProvider.createAccessToken(userId, "USER"))
			.willReturn(expectedAccessToken);

		// when
		String result = authService.createAccessToken(userId);

		// then
		assertThat(result).isEqualTo(expectedAccessToken);
		verify(jwtTokenProvider).createAccessToken(userId, "USER");
	}

	@Test
	@DisplayName("리프레시 토큰에서 사용자 ID 추출")
	void getUserIdFromRefreshToken_Success() {
		// given
		String refreshToken = "refresh.token";
		String expectedUserId = "1";

		given(jwtTokenProvider.getUserId(refreshToken))
			.willReturn(expectedUserId);

		// when
		String result = authService.getUserIdFromRefreshToken(refreshToken);

		// then
		assertThat(result).isEqualTo(expectedUserId);
		verify(jwtTokenProvider).getUserId(refreshToken);
	}

	@Test
	@DisplayName("이메일 중복 검증 - 사용 가능한 이메일")
	void validateEmail_Available() {
		// given
		DuplicateEmailRequest request = new DuplicateEmailRequest("new@example.com");

		given(userService.validateDupleEmail(request.email()))
			.willReturn(true);

		// when
		boolean result = authService.validateEmail(request);

		// then
		assertThat(result).isTrue();
		verify(userService).validateDupleEmail(request.email());
	}

	@Test
	@DisplayName("이메일 중복 검증 - 중복된 이메일")
	void validateEmail_Duplicate() {
		// given
		DuplicateEmailRequest request = new DuplicateEmailRequest("duplicate@example.com");

		given(userService.validateDupleEmail(request.email()))
			.willReturn(false);

		// when
		boolean result = authService.validateEmail(request);

		// then
		assertThat(result).isFalse();
		verify(userService).validateDupleEmail(request.email());
	}
}
