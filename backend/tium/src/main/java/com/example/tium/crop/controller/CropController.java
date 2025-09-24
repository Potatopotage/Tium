package com.example.tium.crop.controller;

import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.crop.dto.request.CropRequest;
import com.example.tium.crop.dto.request.CropUpdateRequest;
import com.example.tium.crop.dto.response.CropResponse;
import com.example.tium.crop.dto.response.CropSicknessResponse;
import com.example.tium.crop.service.CropService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/farms/{farmId}/crops")
@RequiredArgsConstructor
public class CropController implements CropApi {

	private final CropService cropService;

	@PostMapping
	public ResponseEntity<ApiResponse<Void>> createCrop(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@Valid @RequestBody CropRequest request) {
		cropService.createCrop(principal.getUserId(), farmId, request);
		return ResponseEntity.ok(ApiResponse.success("작물이 등록되었습니다."));
	}

	@GetMapping("/{cropId}")
	public ResponseEntity<ApiResponse<CropResponse>> getCrop(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable Long cropId) {
		CropResponse response = cropService.getCropByIdAndFarm(principal.getUserId(), farmId, cropId);
		return ResponseEntity.ok(ApiResponse.success("작물 상세 정보가 조회되었습니다.", response));
	}

	@GetMapping
	public ResponseEntity<ApiResponse<List<CropResponse>>> getAllCrops(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId) {
		List<CropResponse> response = cropService.getCropsByUserAndFarm(principal.getUserId(), farmId);
		return ResponseEntity.ok(ApiResponse.success("작물 목록이 조회되었습니다.", response));
	}

	@GetMapping("/status/{status}")
	public ResponseEntity<ApiResponse<List<CropResponse>>> getCropsByStatus(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable String status) {
		List<CropResponse> response = cropService.getCropsByStatusAndUserFarm(principal.getUserId(), farmId, status);
		return ResponseEntity.ok(ApiResponse.success("상태의 작물 목록이 조회되었습니다.", response));
	}

	@PutMapping("/{cropId}")
	public ResponseEntity<ApiResponse<Void>> updateCrop(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable Long cropId,
		@Valid @RequestBody CropUpdateRequest request) {
		cropService.updateCrop(principal.getUserId(), farmId, cropId, request);
		return ResponseEntity.ok(ApiResponse.success("작물 정보가 수정되었습니다."));
	}

	@PatchMapping("/{cropId}/status")
	public ResponseEntity<ApiResponse<Void>> updateCropStatus(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable Long cropId,
		@RequestParam String status) {
		cropService.updateCropStatus(principal.getUserId(), farmId, cropId, status);
		return ResponseEntity.ok(ApiResponse.success("작물 상태가 변경되었습니다."));
	}

	@DeleteMapping("/{cropId}")
	public ResponseEntity<ApiResponse<Void>> deleteCrop(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable Long cropId) {
		cropService.deleteCrop(principal.getUserId(), farmId, cropId);
		return ResponseEntity.ok(ApiResponse.success("작물이 삭제되었습니다."));
	}

	@DeleteMapping("/batch")
	public ResponseEntity<ApiResponse<Void>> deleteCrops(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@RequestBody List<Long> cropIds) {
		cropService.deleteCrops(principal.getUserId(), farmId, cropIds);
		int deletedCount = cropIds.size();
		return ResponseEntity.ok(ApiResponse.success(deletedCount + "개의 작물이 삭제되었습니다."));
	}

	@PostMapping("/surveys/{surveyId}")
	public ResponseEntity<ApiResponse<Void>> createRecommendedCrop(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable Long surveyId,
		@Valid @RequestBody CropRequest request) {
		cropService.createRecommendedCrop(principal.getUserId(), farmId, surveyId, request);
		return ResponseEntity.ok(ApiResponse.success("추천 작물이 등록되었습니다."));
	}

	@PostMapping(value = "/{cropId}/sickness", consumes = {MediaType.MULTIPART_FORM_DATA_VALUE})
	public ResponseEntity<ApiResponse<CropSicknessResponse>> classificateCropSickness(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long farmId,
		@PathVariable Long cropId,
		@RequestPart(value = "image") MultipartFile image) {
		return ResponseEntity.ok(
			ApiResponse.success("병해충 분류가 완료되었습니다.",
				cropService.classificateCropSickness(principal.getUserId(), farmId, cropId, image))
		);
	}
}
