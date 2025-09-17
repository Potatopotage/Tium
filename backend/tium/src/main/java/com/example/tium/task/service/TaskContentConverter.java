package com.example.tium.task.service;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.task.exception.TaskErrorCode;
import com.example.tium.task.vo.Content;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class TaskContentConverter {

	private static final ObjectMapper objectMapper = new ObjectMapper();

	public String toJson(List<Content> contents) {
		try {
			return objectMapper.writeValueAsString(contents);
		} catch (JsonProcessingException e) {
			throw new BusinessException(TaskErrorCode.TASK_CONTENT_SERIALIZE_FAILED, e);
		}
	}

	public List<Content> fromJson(String json) {
		try {
			return objectMapper.readValue(json,
				objectMapper.getTypeFactory().constructCollectionType(List.class, Content.class));
		} catch (JsonProcessingException e) {
			throw new BusinessException(TaskErrorCode.TASK_CONTENT_DESERIALIZE_FAILED, e);
		}
	}
}
