package com.example.tium.diary.dto.request;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record DiaryRequest(

	@NotBlank(message = "제목은 필수입니다.")
	@Size(max = 100, message = "제목은 100자 이하여야 합니다.")
	String title,

	@NotBlank(message = "내용은 필수입니다.")
	@Size(max = 2000, message = "내용은 2000자 이하여야 합니다.")
	String content,

	@Size(max = 10, message = "사진은 최대 10장만 업로드 할 수 있습니다.")
	List<MultipartFile> images
) {
}
