package com.example.tium.user.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.auth.service.AuthService;
import com.example.tium.common.exception.BusinessException;
import com.example.tium.user.dto.request.ModifyProfileRequest;
import com.example.tium.user.dto.request.PasswordRequest;
import com.example.tium.user.dto.response.ProfileResponse;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;
import com.example.tium.user.exception.UserErrorCode;
import com.example.tium.user.repository.UserRepository;

@Service
@Transactional(readOnly = true)
public class UserService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final AuthService authService;

	@Autowired
	public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, @Lazy AuthService authService) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
		this.authService = authService;
	}

	public Optional<User> findActiveUserByEmail(String email) {
		return userRepository.findByEmail(email);
	}

	public boolean validatePassword(User user, String rawPassword) {
		return passwordEncoder.matches(rawPassword, user.getPassword());
	}

	@Transactional
	public User createUser(String email, String rawPassword, String nickname,
		Gender gender) {
		if (userRepository.existsByEmail(email)) {
			throw new BusinessException(UserErrorCode.USER_ALREADY_EXISTS);
		}

		String encodedPassword = passwordEncoder.encode(rawPassword);
		User user = User.builder()
			.email(email)
			.password(encodedPassword)
			.nickname(nickname)
			.gender(gender)
			.build();
		return userRepository.save(user);
	}

	public ProfileResponse getProfile(Long userId) {
		User user = userRepository.findActiveById(userId)
			.orElseThrow(() -> new BusinessException(UserErrorCode.USER_NOT_FOUND));

		return ProfileResponse.builder()
			.email(user.getEmail())
			.nickname(user.getNickname())
			.age(user.getAge())
			.gender(user.getGender())
			.address(user.getAddress())
			.build();
	}

	@Transactional
	public void modifyProfile(ModifyProfileRequest request, Long userId) {
		User user = userRepository.findActiveById(userId)
			.orElseThrow(() -> new BusinessException(UserErrorCode.USER_NOT_FOUND));

		Gender gender = Gender.valueOf(request.gender());
		user.updateProfile(request.nickname(), request.age(), gender, request.address());
	}

	@Transactional
	public void deleteUser(String accessToken, Long userId) {
		User user = userRepository.findActiveById(userId)
			.orElseThrow(() -> new BusinessException(UserErrorCode.USER_NOT_FOUND));

		authService.logout(accessToken, String.valueOf(userId));
		user.delete();
	}

	public boolean equalsPassword(PasswordRequest request, Long userId) {
		User user = userRepository.findActiveById(userId)
			.orElseThrow(() -> new BusinessException(UserErrorCode.USER_NOT_FOUND));
		return validatePassword(user, request.password());
	}

	@Transactional
	public void changePassword(PasswordRequest request, Long userId) {
		User user = userRepository.findActiveById(userId)
			.orElseThrow(() -> new BusinessException(UserErrorCode.USER_NOT_FOUND));
		if (validatePassword(user, request.password())) {
			throw new BusinessException(UserErrorCode.SAME_PASSWORD);
		}
		user.updatePassword(passwordEncoder.encode(request.password()));
	}

	public boolean validateDupleEmail(String email) {
		return userRepository.existsByEmail(email);
	}
}
