package com.example.tium.diary.dto.response;

import java.time.LocalDateTime;
import java.util.List;

import lombok.Builder;

@Builder
public record DiaryResponse(
	Long id,
	Long cropId,
	String cropAlias,
	String title,
	String content,
	List<String> imageUrl,
	LocalDateTime createdAt,
	LocalDateTime updatedAt
) {
}
