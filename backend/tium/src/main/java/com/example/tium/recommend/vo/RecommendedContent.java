package com.example.tium.recommend.vo;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class RecommendedContent {
	@NotNull(message = "추천 할 일의 추가 여부를 입력해주세요.")
	private Boolean added;

	@NotBlank(message = "할 일을 입력해주세요.")
	private String task;

	@NotBlank(message = "할 일에 대한 설명을 입력해주세요.")
	private String comment;
}
