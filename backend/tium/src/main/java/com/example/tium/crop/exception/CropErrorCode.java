package com.example.tium.crop.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum CropErrorCode implements ErrorCode {
	CROP_NOT_FOUND("CROP_001", "작물을 찾을 수 없습니다.", 404),
	FARM_NOT_FOUND("CROP_002", "농장을 찾을 수 없습니다.", 404),
	USER_NOT_FOUND("CROP_003", "사용자를 찾을 수 없습니다.", 404),
	CROP_REF_NOT_FOUND("CROP_004", "작물 참조 정보를 찾을 수 없습니다.", 404),
	INVALID_CROP_STATUS("CROP_005",
		"유효하지 않은 작물 상태입니다. (PROGRESS, SICK, HARVESTED 중 하나여야 합니다)", 400),
	INVALID_DATE_RANGE("CROP_006", "유효하지 않은 날짜 범위입니다. 시작일이 종료일보다 늦을 수 없습니다.", 400),
	CROP_ALREADY_HARVESTED("CROP_007", "이미 수확된 작물의 상태는 변경할 수 없습니다.", 400),
	FARM_ID_MISMATCH("CROP_008", "요청의 농장 ID와 경로의 농장 ID가 일치하지 않습니다.", 400),
	INVALID_CROP_IDS("CROP_009", "삭제할 작물 ID 목록이 비어있습니다.", 400),
	CROP_ACCESS_DENIED("CROP_010", "해당 농장에 대한 접근 권한이 없습니다.", 403),
	UNAUTHORIZED_ACCESS("CROP_011", "인증이 필요합니다.", 401),
	CATEGORY_NOT_FOUND("CROP_012", "작물 대분류를 찾을 수 없습니다.", 404),
	SURVEY_NOT_FOUND("CROP_013", "설문을 찾을 수 없습니다.", 404),
	INVALID_CROP_IMAGE_TYPE("CROP_014", "잘못된 이미지 형식입니다.", 400),
	CONVERSION_FAILED("CROP_101", "이미지 형식 변환 중 오류가 발생했습니다.", 500);

	private final String code;
	private final String message;
	private final int httpStatus;
}
