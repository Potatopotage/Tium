package com.example.tium.user;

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
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.tium.auth.service.AuthService;
import com.example.tium.common.exception.BusinessException;
import com.example.tium.user.dto.request.ModifyProfileRequest;
import com.example.tium.user.dto.request.PasswordRequest;
import com.example.tium.user.dto.response.ProfileResponse;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;
import com.example.tium.user.exception.UserErrorCode;
import com.example.tium.user.repository.UserRepository;
import com.example.tium.user.service.UserService;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
@DisplayName("UserService 단위 테스트")
public class UserServiceTest {

	@Mock
	private UserRepository userRepository;

	@Mock
	private PasswordEncoder passwordEncoder;

	@Mock
	private AuthService authService;

	@InjectMocks
	private UserService userService;

	@Test
	@DisplayName("이메일로 활성 사용자 조회 성공")
	void findActiveUserByEmail_Success() {
		// given
		String email = "test@example.com";
		User mockUser = createMockUser(1L, email, "테스트유저");

		given(userRepository.findByEmail(email))
			.willReturn(Optional.of(mockUser));

		// when
		Optional<User> result = userService.findActiveUserByEmail(email);

		// then
		assertThat(result).isPresent();
		assertThat(result.get().getEmail()).isEqualTo(email);
		verify(userRepository).findByEmail(email);
	}

	@Test
	@DisplayName("비밀번호 검증 성공")
	void validatePassword_Success() {
		// given
		User user = createMockUser(1L, "test@example.com", "테스트유저");
		String rawPassword = "Password123!";

		given(passwordEncoder.matches(rawPassword, user.getPassword()))
			.willReturn(true);

		// when
		boolean result = userService.validatePassword(user, rawPassword);

		// then
		assertThat(result).isTrue();
		verify(passwordEncoder).matches(rawPassword, user.getPassword());
	}

	@Test
	@DisplayName("비밀번호 검증 실패")
	void validatePassword_Fail() {
		// given
		User user = createMockUser(1L, "test@example.com", "테스트유저");
		String wrongPassword = "WrongPassword!";

		given(passwordEncoder.matches(wrongPassword, user.getPassword()))
			.willReturn(false);

		// when
		boolean result = userService.validatePassword(user, wrongPassword);

		// then
		assertThat(result).isFalse();
		verify(passwordEncoder).matches(wrongPassword, user.getPassword());
	}

	@Test
	@DisplayName("사용자 생성 성공")
	void createUser_Success() {
		// given
		String email = "new@example.com";
		String rawPassword = "Password123!";
		String nickname = "새사용자";
		Gender gender = Gender.M;
		String encodedPassword = "encodedPassword";

		User mockUser = createMockUser(1L, email, nickname);

		given(userRepository.existsByEmail(email)).willReturn(false);
		given(passwordEncoder.encode(rawPassword)).willReturn(encodedPassword);
		given(userRepository.save(any(User.class))).willReturn(mockUser);

		// when
		User result = userService.createUser(email, rawPassword, nickname, gender);

		// then
		assertThat(result).isNotNull();
		assertThat(result.getEmail()).isEqualTo(email);
		assertThat(result.getNickname()).isEqualTo(nickname);

		verify(userRepository).existsByEmail(email);
		verify(passwordEncoder).encode(rawPassword);
		verify(userRepository).save(any(User.class));
	}

	@Test
	@DisplayName("사용자 생성 실패 - 이미 존재하는 이메일")
	void createUser_Fail_EmailExists() {
		// given
		String email = "existing@example.com";
		String rawPassword = "Password123!";
		String nickname = "새사용자";
		Gender gender = Gender.M;

		given(userRepository.existsByEmail(email)).willReturn(true);

		// when & then
		assertThatThrownBy(() -> userService.createUser(email, rawPassword, nickname, gender))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.USER_ALREADY_EXISTS);

		verify(userRepository).existsByEmail(email);
		verify(passwordEncoder, never()).encode(any());
		verify(userRepository, never()).save(any());
	}

	@Test
	@DisplayName("프로필 조회 성공")
	void getProfile_Success() {
		// given
		Long userId = 1L;
		User mockUser = createMockUser(userId, "test@example.com", "테스트유저");
		mockUser = User.builder()
			.id(userId)
			.email("test@example.com")
			.nickname("테스트유저")
			.age(25)
			.gender(Gender.M)
			.address("서울시 강남구")
			.build();

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.of(mockUser));

		// when
		ProfileResponse result = userService.getProfile(userId);

		// then
		assertThat(result.email()).isEqualTo(mockUser.getEmail());
		assertThat(result.nickname()).isEqualTo(mockUser.getNickname());
		assertThat(result.age()).isEqualTo(mockUser.getAge());
		assertThat(result.gender()).isEqualTo(mockUser.getGender());
		assertThat(result.address()).isEqualTo(mockUser.getAddress());

		verify(userRepository).findActiveById(userId);
	}

	@Test
	@DisplayName("프로필 조회 실패 - 사용자 없음")
	void getProfile_Fail_UserNotFound() {
		// given
		Long userId = 999L;

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> userService.getProfile(userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.USER_NOT_FOUND);

		verify(userRepository).findActiveById(userId);
	}

	@Test
	@DisplayName("프로필 수정 성공")
	void modifyProfile_Success() {
		// given
		Long userId = 1L;
		ModifyProfileRequest request = new ModifyProfileRequest(
			"수정된닉네임", 30, "F", "부산시 해운대구"
		);

		User mockUser = createMockUser(userId, "test@example.com", "원래닉네임");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.of(mockUser));

		// when
		userService.modifyProfile(request, userId);

		// then
		verify(userRepository).findActiveById(userId);
		verify(mockUser).updateProfile(
			request.nickname(),
			request.age(),
			Gender.F,
			request.address()
		);
	}

	@Test
	@DisplayName("프로필 수정 실패 - 사용자 없음")
	void modifyProfile_Fail_UserNotFound() {
		// given
		Long userId = 999L;
		ModifyProfileRequest request = new ModifyProfileRequest(
			"수정된닉네임", 30, "F", "부산시 해운대구"
		);

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> userService.modifyProfile(request, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.USER_NOT_FOUND);

		verify(userRepository).findActiveById(userId);
	}

	@Test
	@DisplayName("사용자 삭제 성공")
	void deleteUser_Success() {
		// given
		Long userId = 1L;
		String accessToken = "access.token";
		User mockUser = createMockUser(userId, "test@example.com", "테스트유저");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.of(mockUser));

		// when
		userService.deleteUser(accessToken, userId);

		// then
		verify(userRepository).findActiveById(userId);
		verify(authService).logout(accessToken, String.valueOf(userId));
		verify(mockUser).delete();
	}

	@Test
	@DisplayName("사용자 삭제 실패 - 사용자 없음")
	void deleteUser_Fail_UserNotFound() {
		// given
		Long userId = 999L;
		String accessToken = "access.token";

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> userService.deleteUser(accessToken, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.USER_NOT_FOUND);

		verify(userRepository).findActiveById(userId);
		verify(authService, never()).logout(any(), any());
	}

	@Test
	@DisplayName("비밀번호 일치 확인 성공")
	void equalsPassword_Success() {
		// given
		Long userId = 1L;
		PasswordRequest request = new PasswordRequest("Password123!");
		User mockUser = createMockUser(userId, "test@example.com", "테스트유저");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.of(mockUser));
		given(passwordEncoder.matches(request.password(), mockUser.getPassword()))
			.willReturn(true);

		// when
		boolean result = userService.equalsPassword(request, userId);

		// then
		assertThat(result).isTrue();
		verify(userRepository).findActiveById(userId);
		verify(passwordEncoder).matches(request.password(), mockUser.getPassword());
	}

	@Test
	@DisplayName("비밀번호 일치 확인 실패 - 사용자 없음")
	void equalsPassword_Fail_UserNotFound() {
		// given
		Long userId = 999L;
		PasswordRequest request = new PasswordRequest("Password123!");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> userService.equalsPassword(request, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.USER_NOT_FOUND);

		verify(userRepository).findActiveById(userId);
		verify(passwordEncoder, never()).matches(any(), any());
	}

	@Test
	@DisplayName("비밀번호 변경 성공")
	void changePassword_Success() {
		// given
		Long userId = 1L;
		PasswordRequest request = new PasswordRequest("NewPassword123!");
		String encodedNewPassword = "encodedNewPassword";

		User mockUser = createMockUser(userId, "test@example.com", "테스트유저");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.of(mockUser));
		given(passwordEncoder.matches(request.password(), mockUser.getPassword()))
			.willReturn(false); // 현재 비밀번호와 다름
		given(passwordEncoder.encode(request.password()))
			.willReturn(encodedNewPassword);

		// when
		userService.changePassword(request, userId);

		// then
		verify(userRepository).findActiveById(userId);
		verify(passwordEncoder).matches(request.password(), mockUser.getPassword());
		verify(passwordEncoder).encode(request.password());
		verify(mockUser).updatePassword(encodedNewPassword);
	}

	@Test
	@DisplayName("비밀번호 변경 실패 - 동일한 비밀번호")
	void changePassword_Fail_SamePassword() {
		// given
		Long userId = 1L;
		PasswordRequest request = new PasswordRequest("CurrentPassword123!");

		User mockUser = createMockUser(userId, "test@example.com", "테스트유저");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.of(mockUser));
		given(passwordEncoder.matches(request.password(), mockUser.getPassword()))
			.willReturn(true); // 현재 비밀번호와 동일

		// when & then
		assertThatThrownBy(() -> userService.changePassword(request, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.SAME_PASSWORD);

		verify(userRepository).findActiveById(userId);
		verify(passwordEncoder).matches(request.password(), mockUser.getPassword());
		verify(passwordEncoder, never()).encode(any());
		verify(mockUser, never()).updatePassword(any());
	}

	@Test
	@DisplayName("비밀번호 변경 실패 - 사용자 없음")
	void changePassword_Fail_UserNotFound() {
		// given
		Long userId = 999L;
		PasswordRequest request = new PasswordRequest("NewPassword123!");

		given(userRepository.findActiveById(userId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> userService.changePassword(request, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(UserErrorCode.USER_NOT_FOUND);

		verify(userRepository).findActiveById(userId);
		verify(passwordEncoder, never()).matches(any(), any());
	}

	@Test
	@DisplayName("이메일 중복 검증 - 중복됨")
	void validateDupleEmail_Duplicate() {
		// given
		String email = "duplicate@example.com";

		given(userRepository.existsByEmail(email)).willReturn(true);

		// when
		boolean result = userService.validateDupleEmail(email);

		// then
		assertThat(result).isTrue();
		verify(userRepository).existsByEmail(email);
	}

	@Test
	@DisplayName("이메일 중복 검증 - 사용 가능")
	void validateDupleEmail_Available() {
		// given
		String email = "available@example.com";

		given(userRepository.existsByEmail(email)).willReturn(false);

		// when
		boolean result = userService.validateDupleEmail(email);

		// then
		assertThat(result).isFalse();
		verify(userRepository).existsByEmail(email);
	}

	private User createMockUser(Long id, String email, String nickname) {
		User mockUser = mock(User.class);
		given(mockUser.getId()).willReturn(id);
		given(mockUser.getEmail()).willReturn(email);
		given(mockUser.getNickname()).willReturn(nickname);
		given(mockUser.getPassword()).willReturn("encodedPassword");
		return mockUser;
	}
}
