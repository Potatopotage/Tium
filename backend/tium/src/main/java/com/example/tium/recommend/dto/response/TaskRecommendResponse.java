package com.example.tium.recommend.dto.response;

import java.time.LocalDateTime;
import java.util.List;

import com.example.tium.task.vo.Content;

public record TaskRecommendResponse(
	LocalDateTime date,
	List<String> contents
) {
}
