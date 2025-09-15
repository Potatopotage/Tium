package com.example.tium.farm.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.farm.dto.request.CreateRequest;
import com.example.tium.farm.dto.request.UpdateRequest;
import com.example.tium.farm.dto.response.FarmInfoResponse;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.exception.FarmErrorCode;
import com.example.tium.farm.repository.FarmRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FarmService {

	private final FarmRepository farmRepository;

	public List<FarmInfoResponse> getAllFarmsByUserId(Long userId) {

		return farmRepository.findByUserIdOrderByIsMainDescIdAsc(userId)
			.stream()
			.map(FarmInfoResponse::from)
			.toList();
	}

	public Optional<Farm> getMainFarmByUserId(Long userId) {
		return farmRepository.findByUserIdAndIsMainTrue(userId);
	}

	public Farm getFarmById(Long farmId, Long userId) {
		return farmRepository.findByIdAndUserId(farmId, userId)
			.orElseThrow(() -> new BusinessException(FarmErrorCode.FARM_NOT_FOUND));
	}

	public FarmInfoResponse getFarmInfoById(Long farmId, Long userId) {
		return FarmInfoResponse.from(getFarmById(farmId, userId));
	}

	@Transactional
	public void createFarm(CreateRequest request, Long userId) {
		validateDateRange(request.startDate(), request.endDate());

		long existingFarmCount = farmRepository.countByUserId(userId);
		boolean shouldBeMain = existingFarmCount == 0 || request.isMain();

		if (shouldBeMain) {
			farmRepository.updateAllIsMainToFalse(userId);
		}

		Farm farm = Farm.builder()
			.latitude(request.latitude())
			.longitude(request.longitude())
			.address(request.address())
			.nickname(request.nickname())
			.startDate(request.startDate())
			.endDate(request.endDate())
			.isMain(shouldBeMain)
			.userId(userId)
			.build();

		farmRepository.save(farm);

		if (existingFarmCount > 0 && !request.isMain()) {
			setLatestFarmAsMain(userId);
		}
	}

	@Transactional
	public void updateFarm(Long farmId, Long userId, UpdateRequest request) {
		Farm farm = getFarmById(farmId, userId);
		validateDateRange(request.startDate(), request.endDate());

		farm.updateWith(
			request.latitude(),
			request.longitude(),
			request.address(),
			request.nickname(),
			request.startDate(),
			request.endDate()
		);
	}

	@Transactional
	public void deleteFarm(Long farmId, Long userId) {
		Farm farm = getFarmById(farmId, userId);
		boolean wasMainFarm = farm.isMain();

		farm.softDelete();

		if (wasMainFarm) {
			long remainingFarmCount = farmRepository.countByUserId(userId);
			if (remainingFarmCount > 0) {
				setLatestFarmAsMain(userId);
			}
		}
	}

	@Transactional
	public void changeMainFarm(Long farmId, Long userId) {
		if (!farmRepository.existsByIdAndUserId(farmId, userId)) {
			throw new BusinessException(FarmErrorCode.FARM_NOT_FOUND);
		}

		farmRepository.updateAllIsMainToFalse(userId);
		farmRepository.updateIsMainToTrue(farmId, userId);
	}

	private void validateDateRange(LocalDate startDate, LocalDate endDate) {
		if (endDate != null && endDate.isBefore(startDate)) {
			throw new BusinessException(FarmErrorCode.INVALID_DATE_RANGE);
		}
	}

	private void setLatestFarmAsMain(Long userId) {
		Optional<Farm> latestFarm = farmRepository.findLatestByUserId(userId);
		if (latestFarm.isPresent()) {
			farmRepository.updateAllIsMainToFalse(userId);
			farmRepository.updateIsMainToTrue(latestFarm.get().getId(), userId);
		}
	}
}
