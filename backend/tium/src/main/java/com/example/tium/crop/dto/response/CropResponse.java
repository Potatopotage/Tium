package com.example.tium.crop.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.tium.crop.entity.Crop;

public record CropResponse(
	Long id,
	LocalDate plantingDate,
	LocalDate harvestDate,
	String cropStatus,
	String cropAlias,
	Long farmId,
	Long userId,
	Long cropRefId,
	String cropCategory,
	String cropSpecies,
	LocalDateTime createdAt,
	LocalDateTime updatedAt
) {
	public static CropResponse from(Crop crop) {
		return new CropResponse(
			crop.getId(),
			crop.getPlantingDate(),
			crop.getHarvestDate(),
			crop.getCropStatus(),
			crop.getCropAlias(),
			crop.getFarmId(),
			crop.getUserId(),
			crop.getCropRefId(),
			crop.getCropRef() != null ? crop.getCropRef().getCategory() : null,
			crop.getCropRef() != null ? crop.getCropRef().getSpecies() : null,
			crop.getCreatedAt(),
			crop.getUpdatedAt()
		);
	}
}
