package com.example.tium.recommend.dto.response;

import java.time.LocalDateTime;
import java.util.List;

import com.example.tium.recommend.vo.RecommendedContent;

import lombok.Builder;

@Builder
public record TaskRecommendResponse(
	LocalDateTime date,
	List<RecommendedContent> recommendedContents
) {
}
