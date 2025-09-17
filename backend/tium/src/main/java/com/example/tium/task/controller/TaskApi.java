package com.example.tium.task.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.task.dto.request.TaskRequest;
import com.example.tium.task.dto.response.TaskResponse;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@Tag(name = "할일", description = "작물별 할일 관리 API")
public interface TaskApi {

	@Operation(summary = "할일 목록 조회", description = "특정 작물의 모든 할일을 조회합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<List<TaskResponse>>> getAllTasks(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId
	);

	@Operation(summary = "주차별 할일 조회", description = "특정 작물의 특정 주차 할일을 조회합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<TaskResponse>> getTaskByWeek(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId,
		@PathVariable Integer week
	);

	@Operation(summary = "할일 조회", description = "특정 할일을 ID로 조회합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<TaskResponse>> getTaskById(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId,
		@PathVariable Long taskId
	);

	@Operation(summary = "할일 등록/수정", description = "새로운 할일을 등록하거나 기존 할일을 수정합니다.")
	@SecurityRequirement(name = "bearerAuth")
	ResponseEntity<ApiResponse<Void>> createTask(
		@Parameter(hidden = true) @AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId,
		@Valid @RequestBody TaskRequest request
	);
}
