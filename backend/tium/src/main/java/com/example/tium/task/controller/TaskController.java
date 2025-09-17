package com.example.tium.task.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.tium.common.response.ApiResponse;
import com.example.tium.common.security.CustomUserPrincipal;
import com.example.tium.task.dto.request.TaskRequest;
import com.example.tium.task.dto.response.TaskResponse;
import com.example.tium.task.service.TaskService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/crops/{cropId}")
@RequiredArgsConstructor
public class TaskController implements TaskApi {

	private final TaskService taskService;

	@GetMapping("/tasks")
	public ResponseEntity<ApiResponse<List<TaskResponse>>> getAllTasks(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId) {
		List<TaskResponse> responses = taskService.getAllTasks(principal.getUserId(), cropId);
		return ResponseEntity.ok(ApiResponse.success("할 일 목록 조회에 성공하였습니다.", responses));
	}

	@GetMapping("/task-week/{week}")
	public ResponseEntity<ApiResponse<TaskResponse>> getTaskByWeek(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId,
		@PathVariable Integer week) {
		TaskResponse response = taskService.getTaskByWeek(principal.getUserId(), cropId, week);
		return ResponseEntity.ok(ApiResponse.success("할 일 조회에 성공하였습니다.", response));
	}

	@GetMapping("/tasks/{taskId}")
	public ResponseEntity<ApiResponse<TaskResponse>> getTaskById(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId,
		@PathVariable Long taskId) {
		TaskResponse response = taskService.getTaskById(principal.getUserId(), cropId, taskId);
		return ResponseEntity.ok(ApiResponse.success("할 일 조회에 성공하였습니다.", response));
	}

	@PostMapping("/tasks")
	public ResponseEntity<ApiResponse<Void>> createTask(
		@AuthenticationPrincipal CustomUserPrincipal principal,
		@PathVariable Long cropId,
		@Valid @RequestBody TaskRequest request) {
		taskService.createOrUpdate(principal.getUserId(), cropId, request);
		return ResponseEntity.ok(ApiResponse.success("할 일 등록에 성공하였습니다."));
	}
}
