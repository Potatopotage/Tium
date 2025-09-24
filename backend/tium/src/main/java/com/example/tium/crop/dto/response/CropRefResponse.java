package com.example.tium.crop.dto.response;

import java.util.List;

import lombok.Builder;

@Builder
public record CropRefResponse(
	Long id,
	List<String> categories,
	String cropName,
	String sowingTime,
	Integer growthPeriod,
	Integer difficulty,
	Integer visitCycle,
	String imageUrl
) {
}
