package com.example.tium.user.service;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;
import com.example.tium.user.exception.UserErrorCode;
import com.example.tium.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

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
}
