package com.example.tium.recommend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.recommend.dto.request.CropRecommendRequest;
import com.example.tium.recommend.dto.request.TaskRecommendRequest;
import com.example.tium.recommend.dto.response.CropRecommendListResponse;
import com.example.tium.recommend.dto.response.CropRecommendResponse;
import com.example.tium.recommend.dto.response.TaskRecommendResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;

@Tag(name = "추천", description = "작물 추천, 관리 제안 API")
public interface RecommendApi {
	@Operation(summary = "작물 추천", description = "사용자 설문을 바탕으로 작물을 추천하는 API입니다.")
	ResponseEntity<ApiResponse<CropRecommendListResponse>> recommendCrop(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 고유 ID") @PathVariable(name = "farmId") Long farmId,
		@Parameter(description = "작물 추천용 사용자 설문 정보") @RequestBody CropRecommendRequest request
	);

	@Operation(summary = "작업 추천", description = "설명")
	ResponseEntity<ApiResponse<TaskRecommendResponse>> recommendTask(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "작물 고유 ID") @PathVariable(name = "cropId") Long cropId,
		@Parameter(description = "작물 정보") @RequestBody TaskRecommendRequest request
	);
}
