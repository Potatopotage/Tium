package com.example.tium.crop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.crop.dto.request.CropRequest;
import com.example.tium.crop.dto.request.CropUpdateRequest;
import com.example.tium.crop.dto.response.CropResponse;
import com.example.tium.crop.dto.response.CropSicknessResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@Tag(name = "작물", description = "작물 관리 API")
@SecurityRequirement(name = "bearerAuth")
public interface CropApi {

	@Operation(summary = "작물 등록", description = "농장에 새로운 작물을 등록합니다.")
	ResponseEntity<ApiResponse<Void>> createCrop(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 등록 정보") @Valid @RequestBody CropRequest request);

	@Operation(summary = "작물 상세 조회", description = "특정 작물의 상세 정보를 조회합니다.")
	ResponseEntity<ApiResponse<CropResponse>> getCrop(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 ID") @PathVariable Long cropId);

	@Operation(summary = "작물 목록 조회", description = "농장의 모든 작물 목록을 조회합니다.")
	ResponseEntity<ApiResponse<List<CropResponse>>> getAllCrops(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId);

	@Operation(summary = "작물 상태별 조회", description = "특정 상태의 작물 목록을 조회합니다.")
	ResponseEntity<ApiResponse<List<CropResponse>>> getCropsByStatus(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 상태 (PROGRESS, SICK, HARVESTED)") @PathVariable String status);

	@Operation(summary = "작물 정보 수정", description = "작물의 정보를 수정합니다.")
	ResponseEntity<ApiResponse<Void>> updateCrop(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 ID") @PathVariable Long cropId,
		@Parameter(description = "작물 수정 정보") @Valid @RequestBody CropUpdateRequest request);

	@Operation(summary = "작물 상태 변경", description = "작물의 상태를 변경합니다.")
	ResponseEntity<ApiResponse<Void>> updateCropStatus(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 ID") @PathVariable Long cropId,
		@Parameter(description = "변경할 상태 (PROGRESS, SICK, HARVESTED)") @RequestParam String status);

	@Operation(summary = "작물 삭제", description = "작물을 삭제합니다.")
	ResponseEntity<ApiResponse<Void>> deleteCrop(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 ID") @PathVariable Long cropId);

	@Operation(summary = "작물 일괄 삭제", description = "여러 작물을 일괄 삭제합니다.")
	ResponseEntity<ApiResponse<Void>> deleteCrops(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "삭제할 작물 ID 목록") @RequestBody List<Long> cropIds);

	@Operation(summary = "추천 작물 등록", description = "추천 받은 작물을 등록합니다.")
	ResponseEntity<ApiResponse<Void>> createRecommendedCrop(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "설문 ID") @PathVariable Long surveyId,
		@Parameter(description = "작물 등록 정보") @RequestBody CropRequest request);

	@Operation(summary = "병해충 분류", description = "작물의 병해충 분류를 수행합니다.")
	ResponseEntity<ApiResponse<CropSicknessResponse>> classificateCropSickness(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable Long farmId,
		@Parameter(description = "작물 ID") @PathVariable Long cropId,
		@Parameter(description = "이미지 정보") @RequestPart(value = "image") MultipartFile image);
}
