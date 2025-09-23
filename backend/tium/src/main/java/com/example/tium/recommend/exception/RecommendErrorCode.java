package com.example.tium.recommend.exception;

import com.example.tium.common.exception.ErrorCode;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum RecommendErrorCode implements ErrorCode {
	INVALID_PERIOD("RECM_001", "올바르지 않은 재배 기간입니다.", 400),
	INVALID_PREFERRED_CROPS("RECM_002", "올바르지 않은 카테고리명이 포함되어 있습니다.", 400),
	INVALID_DIFFICULTY("RECM_003", "올바르지 않은 재배 난이도입니다.", 400),
	INVALID_COMPANION("RECM_004", "올바르지 않은 동료 유형입니다.", 400),
	INVALID_FREQUENCY("RECM_005", "올바르지 않은 방문 주기입니다.", 400),
	TOO_FREQUENT_REQUEST("RECM_006", "추천 요청이 너무 빈번합니다. 1시간 후 다시 시도해주세요.", 429);

	private final String code;
	private final String message;
	private final int httpStatus;
}
