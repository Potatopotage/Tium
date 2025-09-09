package com.example.tium.user.service;

import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.user.entity.User;
import com.example.tium.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	// 이메일로 활성 사용자 조회
	public Optional<User> findActiveUserByEmail(String email) {
		return userRepository.findByEmail(email);
	}

	// 비밀번호 검증
	public boolean validatePassword(User user, String rawPassword) {
		return passwordEncoder.matches(rawPassword, user.getPassword());
	}
}
