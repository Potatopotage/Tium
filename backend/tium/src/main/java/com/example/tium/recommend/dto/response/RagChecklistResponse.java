package com.example.tium.recommend.dto.response;

import java.util.List;
import java.util.Map;

public record RagChecklistResponse(
	List<Map<String, String>> checklist
) {
}
