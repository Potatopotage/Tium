package com.example.tium.crop.dto.response;

import java.util.Map;

public record CropSicknessResponse(
	String detections,
	String solutions
) {
}
