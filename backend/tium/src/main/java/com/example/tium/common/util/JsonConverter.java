package com.example.tium.common.util;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
public class JsonConverter {
	private final ObjectMapper objectMapper = new ObjectMapper();

	public <T> String toJson(List<T> content) {
		if (content == null || content.isEmpty()) {
			return null;
		}
		try {
			return objectMapper.writeValueAsString(content);
		} catch (JsonProcessingException e) {
			log.warn("Failed to serialize content: {}", e.getMessage());
			return null;
		}
	}

	public <T> List<T> fromJson(String contentJson, TypeReference<List<T>> typeReference) {
		if (contentJson == null || contentJson.trim().isEmpty()) {
			return new ArrayList<>();
		}
		try {
			return objectMapper.readValue(contentJson, typeReference);
		} catch (JsonProcessingException e) {
			log.warn("Failed to deserialize content: {}", e.getMessage());
			return new ArrayList<>();
		}
	}
}
