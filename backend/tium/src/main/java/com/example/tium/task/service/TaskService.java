package com.example.tium.task.service;

import java.util.List;
import java.util.concurrent.TimeUnit;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.util.JsonConverter;
import com.example.tium.crop.service.CropService;
import com.example.tium.task.dto.request.TaskRequest;
import com.example.tium.task.dto.response.TaskResponse;
import com.example.tium.task.entity.Task;
import com.example.tium.task.exception.TaskErrorCode;
import com.example.tium.task.repository.TaskRepository;
import com.example.tium.task.vo.Content;
import com.fasterxml.jackson.core.type.TypeReference;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class TaskService {

	private static final TypeReference<List<Content>> CONTENT_LIST_TYPE = new TypeReference<>() {
	};
	private final TaskRepository taskRepository;
	private final CropService cropService;
	private final JsonConverter contentConverter;

	private final RedisTemplate<String, Object> redisTemplate;

	public List<TaskResponse> getAllTasks(Long userId, Long cropId) {
		cropService.validateCropOwnership(cropId, userId);
		return taskRepository.findAllByCropIdOrderByWeekAsc(cropId).stream()
			.map(task -> TaskResponse.from(task, contentConverter, CONTENT_LIST_TYPE))
			.toList();
	}

	public TaskResponse getTaskByWeek(Long userId, Long cropId, Integer week) {
		cropService.validateCropOwnership(cropId, userId);
		Task task = taskRepository.findByCropIdAndWeek(cropId, week)
			.orElseThrow(() -> new BusinessException(TaskErrorCode.TASK_NOT_FOUND));
		validateTaskOwnership(task, cropId);
		return TaskResponse.from(task, contentConverter, CONTENT_LIST_TYPE);
	}

	public TaskResponse getTaskById(Long userId, Long cropId, Long taskId) {
		cropService.validateCropOwnership(cropId, userId);
		Task task = taskRepository.findById(taskId)
			.orElseThrow(() -> new BusinessException(TaskErrorCode.TASK_NOT_FOUND));
		validateTaskOwnership(task, cropId);

		return TaskResponse.from(task, contentConverter, CONTENT_LIST_TYPE);
	}

	@Transactional
	public void createOrUpdate(Long userId, Long cropId, TaskRequest request) {
		cropService.validateCropOwnership(cropId, userId);
		Task task = taskRepository.findByCropIdAndWeek(cropId, request.week())
			.orElseGet(() -> Task.builder()
				.crop(cropService.getCropById(cropId))
				.week(request.week())
				.build());

		String jsonContent = contentConverter.toJson(request.contents());
		Task updatedTask = task.toBuilder()
			.content(jsonContent)
			.build();

		if (redisTemplate.hasKey("task_recommend:" + cropId)) {
			redisTemplate.delete("task_recommend:" + cropId);
			redisTemplate.opsForValue().set("task_recommend:" + cropId, jsonContent, 1, TimeUnit.HOURS);
		}

		taskRepository.save(updatedTask);

	}

	private void validateTaskOwnership(Task task, Long cropId) {
		if (!task.getCrop().getId().equals(cropId)) {
			throw new BusinessException(TaskErrorCode.TASK_ACCESS_DENIED);
		}
	}
}
