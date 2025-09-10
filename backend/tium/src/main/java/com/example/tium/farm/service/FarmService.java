package com.example.tium.farm.service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.farm.dto.request.CreateRequest;
import com.example.tium.farm.dto.request.UpdateRequest;
import com.example.tium.farm.dto.response.FarmInfoResponse;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.exception.FarmErrorCode;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.user.entity.User;
import com.example.tium.user.exception.UserErrorCode;
import com.example.tium.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FarmService {

	private static final int MAX_FARM_COUNT = 10;
	private final FarmRepository farmRepository;
	private final UserRepository userRepository;

	public FarmInfoResponse getMainFarm(Long userId) {
		Farm mainFarm = farmRepository.findByUserIdAndIsMainTrue(userId)
			.orElseThrow(() -> new BusinessException(FarmErrorCode.MAIN_FARM_NOT_FOUND));

		return FarmInfoResponse.from(mainFarm);
	}

	@Transactional
	public void changeMainFarm(Long userId, Long farmId) {

		if (!farmRepository.existsByIdAndUserId(farmId, userId)) {
			throw new BusinessException(FarmErrorCode.FARM_ACCESS_DENIED);
		}

		farmRepository.updateAllIsMainToFalse(userId);

		farmRepository.updateIsMainToTrue(farmId, userId);
	}

	@Transactional
	public void createFarm(Long userId, CreateRequest request) {

		User user = userRepository.findById(userId)
			.orElseThrow(() -> new BusinessException(UserErrorCode.USER_NOT_FOUND));

		long farmCount = farmRepository.countByUserId(userId);
		if (farmCount >= MAX_FARM_COUNT) {
			throw new BusinessException(FarmErrorCode.FARM_LIMIT_EXCEEDED);
		}

		if (request.endDate() != null && request.startDate() != null
			&& request.endDate().isBefore(request.startDate())) {
			throw new BusinessException(FarmErrorCode.INVALID_DATE_RANGE);
		}

		boolean isMainFarm = (farmCount == 0) || (request.isMain() != null && request.isMain());

		if (isMainFarm) {
			farmRepository.updateAllIsMainToFalse(userId);
		}

		Farm farm = Farm.builder()
			.latitude(request.latitude())
			.longitude(request.longitude())
			.address(request.address())
			.nickname(request.nickname())
			.startDate(request.startDate() != null ? request.startDate() : LocalDate.now())
			.endDate(request.endDate())
			.isMain(isMainFarm)
			.user(user)
			.visitCycle(request.visitCycle())
			.workers(request.workers())
			.build();

		farmRepository.save(farm);
	}

	public List<FarmInfoResponse> getFarmList(Long userId) {
		List<Farm> farms = farmRepository.findByUserIdOrderByIsMainDescIdAsc(userId);
		return farms.stream()
			.map(FarmInfoResponse::from)
			.collect(Collectors.toList());
	}

	public FarmInfoResponse getFarmDetail(Long userId, Long farmId) {
		Farm farm = farmRepository.findByIdAndUserId(farmId, userId)
			.orElseThrow(() -> new BusinessException(FarmErrorCode.FARM_NOT_FOUND));

		return FarmInfoResponse.from(farm);
	}

	@Transactional
	public void deleteFarm(Long userId, Long farmId) {
		Farm farm = farmRepository.findByIdAndUserId(farmId, userId)
			.orElseThrow(() -> new BusinessException(FarmErrorCode.FARM_NOT_FOUND));

		farmRepository.delete(farm);
	}

	@Transactional
	public void updateFarm(Long userId, Long farmId, UpdateRequest request) {
		Farm farm = farmRepository.findByIdAndUserId(farmId, userId)
			.orElseThrow(() -> new BusinessException(FarmErrorCode.FARM_NOT_FOUND));

		LocalDate startDate = request.startDate() != null ? request.startDate() : farm.getStartDate();
		LocalDate endDate = request.endDate() != null ? request.endDate() : farm.getEndDate();
		if (endDate.isBefore(startDate)) {
			throw new BusinessException(FarmErrorCode.INVALID_DATE_RANGE);
		}

		Farm updatedFarm = Farm.builder()
			.id(farm.getId())
			.latitude(farm.getLatitude())
			.longitude(farm.getLongitude())
			.address(farm.getAddress())
			.nickname(request.nickname() != null ? request.nickname() : farm.getNickname())
			.startDate(startDate)
			.endDate(endDate)
			.isMain(farm.getIsMain())
			.user(farm.getUser())
			.visitCycle(farm.getVisitCycle())
			.workers(request.workers() != null ? request.workers() : farm.getWorkers())
			.build();

		farmRepository.save(updatedFarm);
	}
}
