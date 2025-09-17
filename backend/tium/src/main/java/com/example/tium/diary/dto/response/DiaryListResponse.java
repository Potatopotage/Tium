package com.example.tium.diary.dto.response;

import java.util.List;

public record DiaryListResponse(
	List<DiaryResponse> diaries,
	int count
) {

	public static DiaryListResponse from(List<DiaryResponse> diaries) {
		return new DiaryListResponse(
			diaries,
			diaries.size()
		);
	}
}
