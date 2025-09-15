package com.example.tium.farm.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum FarmErrorCode implements ErrorCode {
	FARM_NOT_FOUND("FARM_001", "농장을 찾을 수 없습니다.", 404),
	FARM_ACCESS_DENIED("FARM_002", "해당 농장에 대한 접근 권한이 없습니다.", 403),
	MAIN_FARM_NOT_FOUND("FARM_003", "메인 농장을 찾을 수 없습니다.", 404),
	INVALID_DATE_RANGE("FARM_004", "종료 날짜는 시작 날짜보다 이후여야 합니다.", 400),
	FARM_LIMIT_EXCEEDED("FARM_005", "농장 개수 제한을 초과했습니다.", 400),
	CANNOT_UNSET_ONLY_MAIN_FARM("FARM_006", "농장이 하나만 있을 때는 메인 농장을 해제할 수 없습니다.", 400);

	private final String code;
	private final String message;
	private final int httpStatus;
}
