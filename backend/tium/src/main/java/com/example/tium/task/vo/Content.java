package com.example.tium.task.vo;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class Content {
	@NotNull(message = "체크 상태를 입력해주세요.")
	private Boolean checked;

	@NotBlank(message = "할 일을 입력해주세요.")
	private String task;

	@NotBlank(message = "설명을 입력해주세요.")
	private String comment;
}
