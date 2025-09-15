package com.example.tium.crop.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.crop.dto.request.CropRefRequest;
import com.example.tium.crop.dto.response.CropRefResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@Tag(name = "작물 참조", description = "작물 참조 정보 관리 API")
public interface CropRefApi {

	@Operation(summary = "작물 참조 목록 조회", description = "모든 작물 참조 정보를 조회합니다.")
	ResponseEntity<ApiResponse<List<CropRefResponse>>> getAllCropRefs();

	@Operation(summary = "작물 참조 정보 등록", description = "새로운 작물 참조 정보를 등록합니다. (테스트용)")
	ResponseEntity<ApiResponse<Void>> createCropRef(
		@Parameter(description = "작물 참조 등록 정보") @Valid @RequestBody CropRefRequest request);
}
