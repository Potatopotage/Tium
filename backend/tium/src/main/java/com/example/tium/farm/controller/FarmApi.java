package com.example.tium.farm.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.farm.dto.request.CreateRequest;
import com.example.tium.farm.dto.request.UpdateRequest;
import com.example.tium.farm.dto.response.FarmInfoResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@Tag(name = "농장", description = "농장 관리 API")
@SecurityRequirement(name = "bearerAuth")
public interface FarmApi {

	@Operation(summary = "메인 농장 조회", description = "사용자의 메인 농장 정보를 조회합니다.")
	ResponseEntity<ApiResponse<FarmInfoResponse>> getMainFarm(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);

	@Operation(summary = "메인 농장 변경", description = "사용자의 메인 농장을 변경합니다.")
	ResponseEntity<ApiResponse<Void>> changeMainFarm(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable("id") Long farmId);

	@Operation(summary = "농장 등록", description = "새로운 농장을 등록합니다.")
	ResponseEntity<ApiResponse<Void>> regist(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 생성 정보") @Valid @RequestBody CreateRequest request);

	@Operation(summary = "농장 목록 조회", description = "사용자의 모든 농장 목록을 조회합니다.")
	ResponseEntity<ApiResponse<List<FarmInfoResponse>>> getFarmList(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);

	@Operation(summary = "농장 상세 조회", description = "특정 농장의 상세 정보를 조회합니다.")
	ResponseEntity<ApiResponse<FarmInfoResponse>> getFarmDetail(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable("id") Long farmId);

	@Operation(summary = "농장 삭제", description = "농장을 삭제합니다.")
	ResponseEntity<ApiResponse<Void>> delete(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable("id") Long farmId);

	@Operation(summary = "농장 수정", description = "농장 정보를 수정합니다.")
	ResponseEntity<ApiResponse<Void>> update(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@Parameter(description = "농장 ID") @PathVariable("id") Long farmId,
		@Parameter(description = "농장 수정 정보") @Valid @RequestBody UpdateRequest request);
}
