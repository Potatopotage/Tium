package com.example.tium.farm.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.farm.dto.request.CreateRequest;
import com.example.tium.farm.dto.request.UpdateRequest;
import com.example.tium.farm.dto.response.FarmInfoResponse;
import com.example.tium.farm.service.FarmService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/farms")
@RequiredArgsConstructor
public class FarmController {
	private final FarmService farmService;

	@GetMapping("/main")
	public ResponseEntity<ApiResponse<FarmInfoResponse>> getMainFarm(
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		FarmInfoResponse mainFarm = farmService.getMainFarm(principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("메인 농장이 조회되었습니다.", mainFarm));
	}

	@PutMapping("/main/{id}")
	public ResponseEntity<ApiResponse<Void>> changeMainFarm(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId) {
		farmService.changeMainFarm(principal.getUserId(), farmId);
		return ResponseEntity.ok(ApiResponse.success("메인 농장이 변경되었습니다."));
	}

	@PostMapping
	public ResponseEntity<ApiResponse<Void>> regist(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@Valid @RequestBody CreateRequest request) {
		farmService.createFarm(principal.getUserId(), request);
		return ResponseEntity.ok(ApiResponse.success("농장이 등록되었습니다."));
	}

	@GetMapping
	public ResponseEntity<ApiResponse<List<FarmInfoResponse>>> getFarmList(
		@AuthenticationPrincipal CustomUserPrincipal principal) {
		List<FarmInfoResponse> farmList = farmService.getFarmList(principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("농장 목록이 조회되었습니다.", farmList));
	}

	@GetMapping("/{id}")
	public ResponseEntity<ApiResponse<FarmInfoResponse>> getFarmDetail(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId) {
		FarmInfoResponse farmDetail = farmService.getFarmDetail(principal.getUserId(), farmId);
		return ResponseEntity.ok(ApiResponse.success("농장 상세 정보가 조회되었습니다.", farmDetail));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponse<Void>> delete(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId) {
		farmService.deleteFarm(principal.getUserId(), farmId);
		return ResponseEntity.ok(ApiResponse.success("농장이 삭제되었습니다."));
	}

	@PutMapping("/{id}")
	public ResponseEntity<ApiResponse<Void>> update(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId,
		@Valid @RequestBody UpdateRequest request) {
		farmService.updateFarm(principal.getUserId(), farmId, request);
		return ResponseEntity.ok(ApiResponse.success("농장이 수정되었습니다."));
	}
}
