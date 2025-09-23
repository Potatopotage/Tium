package com.example.tium.diary.controller;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.diary.dto.request.DiaryRequest;
import com.example.tium.diary.dto.response.DiaryListResponse;
import com.example.tium.diary.dto.response.DiaryResponse;
import com.example.tium.diary.service.DiaryService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/crops/{cropId}/diaries")
@RequiredArgsConstructor
public class DiaryController implements DiaryApi {

	private final DiaryService diaryService;

	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<ApiResponse<Void>> createDiary(
		@PathVariable Long cropId,
		@Valid @ModelAttribute DiaryRequest request,
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		diaryService.createDiary(
			cropId,
			request,
			principal.getUserId()
		);
		return ResponseEntity.ok(ApiResponse.success("일기가 생성되었습니다"));
	}

	@GetMapping("/{diaryId}")
	public ResponseEntity<ApiResponse<DiaryResponse>> getDiary(
		@PathVariable Long cropId,
		@PathVariable Long diaryId,
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		DiaryResponse response = diaryService.getDiary(cropId, diaryId, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("일기를 조회했습니다.", response));
	}

	@GetMapping
	public ResponseEntity<ApiResponse<DiaryListResponse>> getDiariesByCrop(
		@PathVariable Long cropId,
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		DiaryListResponse response = diaryService.getDiariesByCrop(cropId, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("일기 목록을 조회했습니다.", response));
	}

	@PutMapping(value = "/{diaryId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<ApiResponse<Void>> updateDiary(
		@PathVariable Long cropId,
		@PathVariable Long diaryId,
		@Valid @ModelAttribute DiaryRequest request,
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		diaryService.updateDiary(
			cropId,
			diaryId,
			request,
			principal.getUserId()
		);
		return ResponseEntity.ok(ApiResponse.success("일기를 수정했습니다."));
	}

	@DeleteMapping("/{diaryId}")
	public ResponseEntity<ApiResponse<Void>> deleteDiary(
		@PathVariable Long cropId,
		@PathVariable Long diaryId,
		@AuthenticationPrincipal CustomUserPrincipal principal) {

		diaryService.deleteDiary(cropId, diaryId, principal.getUserId());
		return ResponseEntity.ok(ApiResponse.success("일기를 삭제했습니다."));
	}
}
