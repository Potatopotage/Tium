package com.example.tium.diary.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.diary.dto.request.DiaryRequest;
import com.example.tium.diary.dto.response.DiaryListResponse;
import com.example.tium.diary.dto.response.DiaryResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@Tag(name = "일기", description = "작물 일기 관리 API")
@SecurityRequirement(name = "bearerAuth")
public interface DiaryApi {

	@Operation(summary = "일기 작성", description = "작물에 대한 새로운 일기를 작성합니다.")
	ResponseEntity<ApiResponse<Void>> createDiary(@Parameter(description = "작물 ID") @PathVariable("cropId") Long cropId,
		@Parameter(description = "일기 작성 정보") @Valid @RequestBody DiaryRequest request,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);

	@Operation(summary = "일기 상세 조회", description = "특정 일기의 상세 정보를 조회합니다.")
	ResponseEntity<ApiResponse<DiaryResponse>> getDiary(
		@Parameter(description = "작물 ID") @PathVariable("cropId") Long cropId,
		@Parameter(description = "일기 ID") @PathVariable("diaryId") Long diaryId,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);

	@Operation(summary = "작물별 일기 목록 조회", description = "특정 작물의 모든 일기 목록을 조회합니다.")
	ResponseEntity<ApiResponse<DiaryListResponse>> getDiariesByCrop(
		@Parameter(description = "작물 ID") @PathVariable("cropId") Long cropId,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);

	@Operation(summary = "일기 수정", description = "기존 일기 내용을 수정합니다.")
	ResponseEntity<ApiResponse<Void>> updateDiary(
		@Parameter(description = "작물 ID") @PathVariable("cropId") Long cropId,
		@Parameter(description = "일기 ID") @PathVariable("diaryId") Long diaryId,
		@Parameter(description = "일기 수정 정보") @Valid @RequestBody DiaryRequest request,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);

	@Operation(summary = "일기 삭제", description = "일기를 삭제합니다.")
	ResponseEntity<ApiResponse<Void>> deleteDiary(@Parameter(description = "작물 ID") @PathVariable("cropId") Long cropId,
		@Parameter(description = "일기 ID") @PathVariable("diaryId") Long diaryId,
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal);
}
