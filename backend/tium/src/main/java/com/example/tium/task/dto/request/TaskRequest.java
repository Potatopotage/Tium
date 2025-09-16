package com.example.tium.task.dto.request;

import java.util.List;

import com.example.tium.task.vo.Content;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record TaskRequest(
	@NotNull(message = "주차를 입력해주세요.")
	@Min(value = 1, message = "주차는 1 이상이어야 합니다.")
	@Max(value = 104, message = "주차는 104 이하여야 합니다.")  // 2년 고려
	Integer week,

	@Valid
	@NotNull(message = "할일 내용을 입력해주세요.")
	@Size(min = 1, message = "할일을 최소 1개 이상 입력해주세요.")
	List<Content> contents
) {
}
