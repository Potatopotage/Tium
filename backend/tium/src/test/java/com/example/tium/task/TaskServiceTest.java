package com.example.tium.task;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.*;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.exception.CommonErrorCode;
import com.example.tium.common.util.JsonConverter;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.service.CropService;
import com.example.tium.task.dto.request.TaskRequest;
import com.example.tium.task.dto.response.TaskResponse;
import com.example.tium.task.entity.Task;
import com.example.tium.task.exception.TaskErrorCode;
import com.example.tium.task.repository.TaskRepository;
import com.example.tium.task.service.TaskService;
import com.example.tium.task.vo.Content;
import com.fasterxml.jackson.core.type.TypeReference;

@ExtendWith(MockitoExtension.class)
@DisplayName("TaskService 단위 테스트")
@MockitoSettings(strictness = Strictness.LENIENT)
public class TaskServiceTest {

	@Mock
	private TaskRepository taskRepository;

	@Mock
	private CropService cropService;

	@Mock
	private JsonConverter contentConverter;

	@InjectMocks
	private TaskService taskService;

	@Mock
	private RedisTemplate<String, Object> redisTemplate;

	@Mock
	private ValueOperations<String, Object> valueOperations;

	@Test
	@DisplayName("모든 할일 조회 성공")
	void getAllTasks_Success() {
		// given
		Long userId = 1L;
		Long cropId = 1L;

		List<Task> mockTasks = List.of(createMockTask(1L, cropId, 1), createMockTask(2L, cropId, 2),
			createMockTask(3L, cropId, 3));

		List<Content> mockContents = List.of(new Content(false, "물주기", "물을 주세요"),
			new Content(true, "잡초제거", "잡초를 뽑으세요"));

		given(taskRepository.findAllByCropIdOrderByWeekAsc(cropId)).willReturn(mockTasks);
		given(contentConverter.fromJson(anyString(), any(TypeReference.class))).willReturn(mockContents);

		// when
		List<TaskResponse> result = taskService.getAllTasks(userId, cropId);

		// then
		assertThat(result).hasSize(3);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findAllByCropIdOrderByWeekAsc(cropId);
		verify(contentConverter, times(3)).fromJson(anyString(), any(TypeReference.class));
	}

	@Test
	@DisplayName("주차별 할일 조회 성공")
	void getTaskByWeek_Success() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Integer week = 1;

		Task mockTask = createMockTask(1L, cropId, week);
		List<Content> mockContents = List.of(new Content(false, "물주기", "물을 주세요"));

		given(taskRepository.findByCropIdAndWeek(cropId, week)).willReturn(Optional.of(mockTask));
		given(contentConverter.fromJson(anyString(), any(TypeReference.class))).willReturn(mockContents);

		// when
		TaskResponse result = taskService.getTaskByWeek(userId, cropId, week);

		// then
		assertThat(result.id()).isEqualTo(mockTask.getId());
		assertThat(result.week()).isEqualTo(week);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findByCropIdAndWeek(cropId, week);
		verify(contentConverter).fromJson(anyString(), any(TypeReference.class));
	}

	@Test
	@DisplayName("주차별 할일 조회 실패 - 할일 없음")
	void getTaskByWeek_Fail_TaskNotFound() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Integer week = 999;

		given(taskRepository.findByCropIdAndWeek(cropId, week)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> taskService.getTaskByWeek(userId, cropId, week)).isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(TaskErrorCode.TASK_NOT_FOUND);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findByCropIdAndWeek(cropId, week);
		verify(contentConverter, never()).fromJson(any(), any(TypeReference.class));
	}

	@Test
	@DisplayName("ID로 할일 조회 성공")
	void getTaskById_Success() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Long taskId = 1L;

		Task mockTask = createMockTask(taskId, cropId, 1);
		List<Content> mockContents = List.of(new Content(true, "비료주기", "비료를 뿌려주세요"));

		given(taskRepository.findById(taskId)).willReturn(Optional.of(mockTask));
		given(contentConverter.fromJson(anyString(), any(TypeReference.class))).willReturn(mockContents);

		// when
		TaskResponse result = taskService.getTaskById(userId, cropId, taskId);

		// then
		assertThat(result.id()).isEqualTo(taskId);
		assertThat(result.content()).isEqualTo(mockContents);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findById(taskId);
		verify(contentConverter).fromJson(anyString(), any(TypeReference.class));
	}

	@Test
	@DisplayName("ID로 할일 조회 실패 - 할일 없음")
	void getTaskById_Fail_TaskNotFound() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Long taskId = 999L;

		given(taskRepository.findById(taskId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> taskService.getTaskById(userId, cropId, taskId)).isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(TaskErrorCode.TASK_NOT_FOUND);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findById(taskId);
		verify(contentConverter, never()).fromJson(any(), any(TypeReference.class));
	}

	@Test
	@DisplayName("ID로 할일 조회 실패 - 작물 불일치")
	void getTaskById_Fail_TaskAccessDenied() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Long taskId = 1L;
		Long otherCropId = 2L; // 다른 작물의 할일

		Task mockTask = createMockTask(taskId, otherCropId, 1);

		given(taskRepository.findById(taskId)).willReturn(Optional.of(mockTask));

		// when & then
		assertThatThrownBy(() -> taskService.getTaskById(userId, cropId, taskId)).isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(TaskErrorCode.TASK_ACCESS_DENIED);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findById(taskId);
		verify(contentConverter, never()).fromJson(any(), any(TypeReference.class));
	}

	@Test
	@DisplayName("할일 생성 성공 - 새로운 할일")
	void createOrUpdate_Success_NewTask() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Integer week = 1;

		List<Content> requestContents = List.of(new Content(false, "물주기", "물을 주세요"),
			new Content(false, "잡초제거", "잡초를 뽑으세요"));

		TaskRequest request = new TaskRequest(week, requestContents);
		String jsonContent = "[{\"checked\":false,\"task\":\"물주기\",\"comment\":\"물을 주세요\"}]";

		Crop mockCrop = createMockCrop(cropId);
		Task savedTask = createMockTask(1L, cropId, week);

		given(taskRepository.findByCropIdAndWeek(cropId, week)).willReturn(Optional.empty()); // 기존 할일 없음
		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(contentConverter.toJson(requestContents)).willReturn(jsonContent);
		given(taskRepository.save(any(Task.class))).willReturn(savedTask);

		given(redisTemplate.hasKey(anyString())).willReturn(false);

		// when
		taskService.createOrUpdate(userId, cropId, request);

		// then
		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findByCropIdAndWeek(cropId, week);
		verify(cropService).getCropById(cropId);
		verify(contentConverter).toJson(requestContents);
		verify(taskRepository).save(
			argThat(task -> task.getWeek().equals(week) && task.getContent().equals(jsonContent)));
	}

	@Test
	@DisplayName("할일 수정 성공 - 기존 할일 업데이트")
	void createOrUpdate_Success_UpdateExisting() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Integer week = 1;

		List<Content> requestContents = List.of(new Content(true, "수정된 할일", "수정된 할일 코멘트"));

		TaskRequest request = new TaskRequest(week, requestContents);
		String jsonContent = "[{\"checked\":true,\"task\":\"수정된 할일\",\"comment\":\"수정된 할일 코멘트\"}]";

		Task existingTask = createMockTask(1L, cropId, week);
		Task updatedTask = createMockTask(1L, cropId, week);
		Crop mockCrop = createMockCrop(cropId); // 미리 생성

		given(taskRepository.findByCropIdAndWeek(cropId, week)).willReturn(Optional.of(existingTask));
		given(contentConverter.toJson(requestContents)).willReturn(jsonContent);
		given(existingTask.toBuilder()).willReturn(Task.builder().id(1L).crop(mockCrop)  // 이미 생성된 mock 사용
			.week(week));
		given(taskRepository.save(any(Task.class))).willReturn(updatedTask);

		given(redisTemplate.hasKey(anyString())).willReturn(true);
		given(redisTemplate.opsForValue()).willReturn(valueOperations);

		// when
		taskService.createOrUpdate(userId, cropId, request);

		// then
		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findByCropIdAndWeek(cropId, week);
		verify(contentConverter).toJson(requestContents);
		verify(taskRepository).save(any(Task.class));
	}

	@Test
	@DisplayName("할일 생성/수정 실패 - 작물 권한 없음")
	void createOrUpdate_Fail_CropAccessDenied() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		TaskRequest request = new TaskRequest(1, List.of(new Content(false, "할일", "할일 코멘트")));

		doThrow(new BusinessException(TaskErrorCode.TASK_ACCESS_DENIED)).when(cropService)
			.validateCropOwnership(cropId, userId);

		// when & then
		assertThatThrownBy(() -> taskService.createOrUpdate(userId, cropId, request)).isInstanceOf(
			BusinessException.class).extracting("errorCode").isEqualTo(TaskErrorCode.TASK_ACCESS_DENIED);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository, never()).findByCropIdAndWeek(any(), any());
		verify(taskRepository, never()).save(any());
	}

	@Test
	@DisplayName("할일 생성/수정 실패 - JSON 직렬화 실패")
	void createOrUpdate_Fail_JsonSerializationError() {
		// given
		Long userId = 1L;
		Long cropId = 1L;
		Integer week = 1;

		List<Content> requestContents = List.of(new Content(false, "할일", "할일 코멘트"));
		TaskRequest request = new TaskRequest(week, requestContents);

		given(taskRepository.findByCropIdAndWeek(cropId, week)).willReturn(Optional.empty());
		Crop mockCrop = createMockCrop(cropId);
		given(cropService.getCropById(cropId)).willReturn(mockCrop);
		given(contentConverter.toJson(requestContents)).willThrow(
			new BusinessException(CommonErrorCode.CONTENT_SERIALIZE_FAILED));

		// when & then
		assertThatThrownBy(() -> taskService.createOrUpdate(userId, cropId, request)).isInstanceOf(
			BusinessException.class).extracting("errorCode").isEqualTo(CommonErrorCode.CONTENT_SERIALIZE_FAILED);

		verify(cropService).validateCropOwnership(cropId, userId);
		verify(taskRepository).findByCropIdAndWeek(cropId, week);
		verify(contentConverter).toJson(requestContents);
		verify(taskRepository, never()).save(any());
	}

	// Helper methods
	private Task createMockTask(Long taskId, Long cropId, Integer week) {
		Task mockTask = mock(Task.class);
		Crop mockCrop = createMockCrop(cropId);

		given(mockTask.getId()).willReturn(taskId);
		given(mockTask.getWeek()).willReturn(week);
		given(mockTask.getContent()).willReturn("[{\"checked\":false,\"task\":\"테스트할일\",\"comment\":\"테스트코멘트\"}]");
		given(mockTask.getCrop()).willReturn(mockCrop);

		// toBuilder() 메서드 모킹
		given(mockTask.toBuilder()).willReturn(
			Task.builder()
				.id(taskId)
				.crop(mockCrop)
				.week(week)
				.content("[{\"checked\":false,\"task\":\"테스트할일\",\"comment\":\"테스트코멘트\"}]"));

		return mockTask;
	}

	private Crop createMockCrop(Long cropId) {
		Crop mockCrop = mock(Crop.class);
		given(mockCrop.getId()).willReturn(cropId);
		return mockCrop;
	}
}
