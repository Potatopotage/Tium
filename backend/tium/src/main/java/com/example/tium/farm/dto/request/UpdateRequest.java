package com.example.tium.farm.dto.request;

import java.time.LocalDate;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateRequest(

	@Size(max = 20, message = "농장 별명은 20자를 초과할 수 없습니다")
	@Pattern(regexp = "^\\S.*\\S$|^\\S$|^$", message = "농장 별명은 앞 뒤 공백이 올 수 없습니다")
	String nickname,

	@FutureOrPresent(message = "시작 날짜는 미래 또는 현재여야 합니다")
	LocalDate startDate,

	LocalDate endDate
) {
}
