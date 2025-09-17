package com.example.tium.farm.dto.request;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateRequest(
	@NotNull(message = "위도 값은 필수입니다.")
	@DecimalMin(value = "-90.0", message = "위도는 -90.0 이상이어야 합니다")
	@DecimalMax(value = "90.0", message = "위도는 90.0 이하여야 합니다")
	BigDecimal latitude,

	@NotNull(message = "경도 값은 필수입니다.")
	@DecimalMin(value = "-180.0", message = "경도는 -180.0 이상이어야 합니다")
	@DecimalMax(value = "180.0", message = "경도는 180.0 이하여야 합니다")
	BigDecimal longitude,

	@NotBlank(message = "주소 값은 필수입니다.")
	@Size(max = 256, message = "주소는 256자를 초과할 수 없습니다")
	String address,

	@NotBlank(message = "별명 값은 필수입니다.")
	@Size(max = 20, message = "농장 별명은 20자를 초과할 수 없습니다")
	@Pattern(regexp = "^\\S.*\\S$|^\\S$|^$", message = "농장 별명은 앞뒤 공백이 올 수 없습니다")
	String nickname,

	LocalDate startDate,

	LocalDate endDate,

	@NotNull(message = "메인 농장 여부 값은 필수입니다.")
	Boolean isMain
) {
}
