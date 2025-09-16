package com.example.tium.task.dto.response;

import java.util.List;

import com.example.tium.task.entity.Task;
import com.example.tium.task.service.TaskContentConverter;
import com.example.tium.task.vo.Content;

import lombok.Builder;

@Builder
public record TaskResponse(
	Long id,
	Integer week,
	List<Content> content
) {
	public static TaskResponse from(Task task, TaskContentConverter converter) {
		return TaskResponse.builder()
			.id(task.getId())
			.week(task.getWeek())
			.content(converter.fromJson(task.getContent()))
			.build();
	}
}
