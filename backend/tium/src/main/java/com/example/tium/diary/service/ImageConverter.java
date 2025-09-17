package com.example.tium.diary.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Component;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
public class ImageConverter {
	private static final ObjectMapper objectMapper = new ObjectMapper();

	public String serializeImageUrls(List<String> imageUrls) {
		if (imageUrls == null || imageUrls.isEmpty()) {
			return null;
		}
		try {
			return objectMapper.writeValueAsString(imageUrls);
		} catch (JsonProcessingException e) {
			log.warn("Failed to serialize image URLs: {}", e.getMessage());
			return null;
		}
	}

	public List<String> deserializeImageUrls(String imageUrlJson) {
		if (imageUrlJson == null || imageUrlJson.trim().isEmpty()) {
			return new ArrayList<>();
		}
		try {
			return objectMapper.readValue(imageUrlJson, new TypeReference<List<String>>() {
			});
		} catch (JsonProcessingException e) {
			log.warn("Failed to deserialize image URLs: {}", e.getMessage());
			return new ArrayList<>();
		}
	}
}
