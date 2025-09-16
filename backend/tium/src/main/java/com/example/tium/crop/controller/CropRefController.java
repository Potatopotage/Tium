package com.example.tium.crop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.crop.dto.request.CropRefRequest;
import com.example.tium.crop.dto.response.CropRefResponse;
import com.example.tium.crop.service.CropRefService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/crop-refs")
@RequiredArgsConstructor
public class CropRefController implements CropRefApi {

	private final CropRefService cropRefService;

	@GetMapping
	public ResponseEntity<ApiResponse<List<CropRefResponse>>> getAllCropRefs() {
		List<CropRefResponse> response = cropRefService.getAllCropRefs();
		return ResponseEntity.ok(ApiResponse.success("작물 참조 목록이 조회되었습니다.", response));
	}

	@PostMapping
	public ResponseEntity<ApiResponse<Void>> createCropRef(@Valid @RequestBody CropRefRequest request) {
		cropRefService.createCropRef(request);
		return ResponseEntity.ok(ApiResponse.success("작물 참조 정보가 추가되었습니다."));
	}
}
