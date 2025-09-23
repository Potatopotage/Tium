package com.example.tium.crop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.crop.dto.request.CropRefRequest;
import com.example.tium.crop.dto.response.CropRefResponse;
import com.example.tium.crop.service.CropRefService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/crop-refs")
@RequiredArgsConstructor
public class CropRefController implements CropRefApi {

	private final CropRefService cropRefService;

	@GetMapping
	public ResponseEntity<ApiResponse<List<CropRefResponse>>> getAllCropRefs() {
		List<CropRefResponse> response = cropRefService.getAllCropRefs();
		return ResponseEntity.ok(ApiResponse.success("작물 참조 목록이 조회되었습니다.", response));
	}

	@PostMapping(consumes = "multipart/form-data")
	public ResponseEntity<ApiResponse<Void>> createCropRef(@Valid @ModelAttribute CropRefRequest request) {
		cropRefService.createCropRef(request);
		return ResponseEntity.ok(ApiResponse.success("작물 참조 정보가 추가되었습니다."));
	}

	@PutMapping(value = "/{cropRefId}", consumes = "multipart/form-data")
	public ResponseEntity<ApiResponse<Void>> updateCropRef(@PathVariable Long cropRefId,
		@Valid @ModelAttribute CropRefRequest request) {
		cropRefService.updateCropRef(cropRefId, request);
		return ResponseEntity.ok(ApiResponse.success("작물 참조 정보가 수정되었습니다."));
	}

	@DeleteMapping("/{cropRefId}")
	public ResponseEntity<ApiResponse<Void>> deleteCropRef(@PathVariable Long cropRefId) {
		cropRefService.deleteCropRef(cropRefId);
		return ResponseEntity.ok(ApiResponse.success("작물 참조 정보가 삭제되었습니다."));
	}
}
