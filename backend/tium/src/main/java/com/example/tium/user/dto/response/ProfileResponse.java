package com.example.tium.user.dto.response;

import com.example.tium.user.entity.Gender;

import lombok.Builder;

@Builder
public record ProfileResponse(
	String email,
	String nickname,
	Integer age,
	Gender gender,
	String address
) {
}
