package com.example.tium.crop.dto.response;

import com.example.tium.crop.entity.CropRef;

public record CropRefResponse(
	Long id,
	String category,
	String species
) {
	public static CropRefResponse from(CropRef cropRef) {
		return new CropRefResponse(
			cropRef.getId(),
			cropRef.getCategory(),
			cropRef.getSpecies()
		);
	}
}
