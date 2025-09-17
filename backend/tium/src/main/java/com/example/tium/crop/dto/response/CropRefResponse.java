package com.example.tium.crop.dto.response;

import java.util.List;

import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.service.CropRefService;

public record CropRefResponse(
	Long id,
	List<String> categories,
	String cropName,
	String sowingTime,
	Integer growthPeriod,
	Integer difficulty,
	Integer visitCycle
) {
	public static CropRefResponse from(CropRef cropRef, List<String> categories) {
		return new CropRefResponse(
			cropRef.getId(),
			categories,
			cropRef.getCropName(),
			cropRef.getSowingTime(),
			cropRef.getGrowthPeriod(),
			cropRef.getDifficulty(),
			cropRef.getVisitCycle()
		);
	}
}
