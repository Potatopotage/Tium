package com.example.tium.farm.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.tium.farm.entity.Farm;

public record FarmInfoResponse(
	Long id,
	BigDecimal latitude,
	BigDecimal longitude,
	String address,
	String nickname,
	LocalDate startDate,
	LocalDate endDate,
	Boolean isMain,
	Long userId,
	Byte visitCycle,
	Byte workers,
	boolean isActive
) {

	public static FarmInfoResponse from(Farm farm) {
		return new FarmInfoResponse(
			farm.getId(),
			farm.getLatitude(),
			farm.getLongitude(),
			farm.getAddress(),
			farm.getNickname(),
			farm.getStartDate(),
			farm.getEndDate(),
			farm.getIsMain(),
			farm.getUser() != null ? farm.getUser().getId() : null,
			farm.getVisitCycle(),
			farm.getWorkers(),
			farm.isActive()
		);
	}
}
