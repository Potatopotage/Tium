package com.example.tium.farm.controller;

import java.util.List;
import java.util.Optional;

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
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.service.FarmService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/farms")
@RequiredArgsConstructor
public class FarmController implements FarmApi {

	private final FarmService farmService;

	@GetMapping("/main")
	public ResponseEntity<ApiResponse<FarmInfoResponse>> getMainFarm(
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		Optional<Farm> mainFarm = farmService.getMainFarmByUserId(principal.getUserId());
		FarmInfoResponse response = mainFarm.map(FarmInfoResponse::from).orElse(null);
		String message = mainFarm.isPresent() ? "메인 농장이 조회되었습니다." : "메인 농장이 없습니다.";

		return ResponseEntity.ok(ApiResponse.success(message, response));
	}

	@PutMapping("/main/{id}")
	public ResponseEntity<ApiResponse<Void>> changeMainFarm(@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId) {

		farmService.changeMainFarm(farmId, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("메인 농장이 변경되었습니다."));
	}

	@PostMapping
	public ResponseEntity<ApiResponse<Void>> regist(@AuthenticationPrincipal CustomUserPrincipal principal,
		@Valid @RequestBody CreateRequest request) {

		farmService.createFarm(request, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("농장이 등록되었습니다."));
	}

	@GetMapping
	public ResponseEntity<ApiResponse<List<FarmInfoResponse>>> getFarmList(
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		List<Farm> farmList = farmService.getAllFarmsByUserId(principal.getUserId());
		List<FarmInfoResponse> responseList = farmList.stream().map(FarmInfoResponse::from).toList();

		return ResponseEntity.ok(ApiResponse.success("농장 목록이 조회되었습니다.", responseList));
	}

	@GetMapping("/{id}")
	public ResponseEntity<ApiResponse<FarmInfoResponse>> getFarmDetail(
		@AuthenticationPrincipal CustomUserPrincipal principal, @PathVariable("id") Long farmId) {

		Farm farm = farmService.getFarmById(farmId, principal.getUserId());
		FarmInfoResponse response = FarmInfoResponse.from(farm);
		return ResponseEntity.ok(ApiResponse.success("농장 상세 정보가 조회되었습니다.", response));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<ApiResponse<Void>> delete(@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId) {

		farmService.deleteFarm(farmId, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("농장이 삭제되었습니다."));
	}

	@PutMapping("/{id}")
	public ResponseEntity<ApiResponse<Void>> update(@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable("id") Long farmId, @Valid @RequestBody UpdateRequest request) {

		farmService.updateFarm(farmId, principal.getUserId(), request);
		return ResponseEntity.ok(ApiResponse.success("농장이 수정되었습니다."));
	}
}
