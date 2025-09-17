package com.example.tium.recommend.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.recommend.dto.request.CropRecommendRequest;
import com.example.tium.recommend.dto.response.CropRecommendResponse;
import com.example.tium.recommend.service.RecommendService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class RecommendController implements RecommendApi {

	private final RecommendService recommendService;

	@Override
	@PostMapping("/farms/{farmId}/crop-recom")
	public ResponseEntity<ApiResponse<List<CropRecommendResponse>>> recommendCrop(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable(name = "farmId") Long farmId,
		@RequestBody CropRecommendRequest request) {

		return ResponseEntity.ok(ApiResponse.success(
			"작물 추천이 완료되었습니다",
			recommendService.recommendCrop(principal.getUserId(), farmId, request)
		));
	}
}
