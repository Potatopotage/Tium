package com.example.tium.farm;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.farm.dto.request.CreateRequest;
import com.example.tium.farm.dto.request.UpdateRequest;
import com.example.tium.farm.dto.response.FarmInfoResponse;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.exception.FarmErrorCode;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.farm.service.FarmService;

@ExtendWith(MockitoExtension.class)
@DisplayName("FarmService 단위 테스트")
@MockitoSettings(strictness = Strictness.LENIENT)
public class FarmServiceTest {

	@Mock
	private FarmRepository farmRepository;

	@InjectMocks
	private FarmService farmService;

	@Test
	@DisplayName("사용자의 모든 농장 목록 조회 성공")
	void getAllFarmsByUserId_Success() {
		// given
		Long userId = 1L;
		List<Farm> mockFarms = List.of(
			createMockFarm(1L, "메인농장", true),
			createMockFarm(2L, "보조농장", false)
		);

		given(farmRepository.findByUserIdOrderByIsMainDescIdAsc(userId))
			.willReturn(mockFarms);

		// when
		List<FarmInfoResponse> result = farmService.getAllFarmsByUserId(userId);

		// then
		assertThat(result).hasSize(2);
		assertThat(result.get(0).nickname()).isEqualTo("메인농장");
		assertThat(result.get(1).nickname()).isEqualTo("보조농장");

		verify(farmRepository).findByUserIdOrderByIsMainDescIdAsc(userId);
	}

	@Test
	@DisplayName("메인 농장 조회 성공")
	void getMainFarmByUserId_Success() {
		// given
		Long userId = 1L;
		Farm mockMainFarm = createMockFarm(1L, "메인농장", true);

		given(farmRepository.findByUserIdAndIsMainTrue(userId))
			.willReturn(Optional.of(mockMainFarm));

		// when
		Optional<Farm> result = farmService.getMainFarmByUserId(userId);

		// then
		assertThat(result).isPresent();
		assertThat(result.get().getNickname()).isEqualTo("메인농장");
		assertThat(result.get().getIsMain()).isTrue();

		verify(farmRepository).findByUserIdAndIsMainTrue(userId);
	}

	@Test
	@DisplayName("메인 농장 조회 실패 - 메인 농장 없음")
	void getMainFarmByUserId_NotFound() {
		// given
		Long userId = 1L;

		given(farmRepository.findByUserIdAndIsMainTrue(userId))
			.willReturn(Optional.empty());

		// when
		Optional<Farm> result = farmService.getMainFarmByUserId(userId);

		// then
		assertThat(result).isEmpty();
		verify(farmRepository).findByUserIdAndIsMainTrue(userId);
	}

	@Test
	@DisplayName("농장 ID로 조회 성공")
	void getFarmById_Success() {
		// given
		Long farmId = 1L;
		Long userId = 1L;
		Farm mockFarm = createMockFarm(farmId, "테스트농장", false);

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.of(mockFarm));

		// when
		Farm result = farmService.getFarmById(farmId, userId);

		// then
		assertThat(result.getId()).isEqualTo(farmId);
		assertThat(result.getNickname()).isEqualTo("테스트농장");

		verify(farmRepository).findByIdAndUserId(farmId, userId);
	}

	@Test
	@DisplayName("농장 ID로 조회 실패 - 농장 없음")
	void getFarmById_NotFound() {
		// given
		Long farmId = 999L;
		Long userId = 1L;

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> farmService.getFarmById(farmId, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(FarmErrorCode.FARM_NOT_FOUND);

		verify(farmRepository).findByIdAndUserId(farmId, userId);
	}

	@Test
	@DisplayName("농장 정보 조회 성공")
	void getFarmInfoById_Success() {
		// given
		Long farmId = 1L;
		Long userId = 1L;
		Farm mockFarm = createMockFarm(farmId, "테스트농장", false);

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.of(mockFarm));

		// when
		FarmInfoResponse result = farmService.getFarmInfoById(farmId, userId);

		// then
		assertThat(result.id()).isEqualTo(farmId);
		assertThat(result.nickname()).isEqualTo("테스트농장");

		verify(farmRepository).findByIdAndUserId(farmId, userId);
	}

	@Test
	@DisplayName("농장 생성 성공 - 첫 번째 농장 (자동으로 메인)")
	void createFarm_Success_FirstFarm() {
		// given
		Long userId = 1L;
		CreateRequest request = createValidCreateRequest(false); // 메인 농장 아님으로 요청해도

		given(farmRepository.countByUserId(userId)).willReturn(0L); // 기존 농장 없음
		given(farmRepository.save(any(Farm.class))).willAnswer(invocation -> invocation.getArgument(0));

		// when
		farmService.createFarm(request, userId);

		// then
		verify(farmRepository).countByUserId(userId);
		verify(farmRepository).updateAllIsMainToFalse(userId); // 첫 농장이므로 호출됨
		verify(farmRepository).save(argThat(farm ->
			farm.getIsMain() == true
				&& farm.getNickname().equals(request.nickname())
		));
	}

	@Test
	@DisplayName("농장 생성 성공 - 메인 농장으로 생성")
	void createFarm_Success_AsMain() {
		// given
		Long userId = 1L;
		CreateRequest request = createValidCreateRequest(true); // 메인 농장으로 요청

		given(farmRepository.countByUserId(userId)).willReturn(1L); // 기존 농장 있음
		given(farmRepository.save(any(Farm.class))).willAnswer(invocation -> invocation.getArgument(0));

		// when
		farmService.createFarm(request, userId);

		// then
		verify(farmRepository).countByUserId(userId);
		verify(farmRepository).updateAllIsMainToFalse(userId); // 기존 메인 해제
		verify(farmRepository).save(argThat(farm ->
			farm.getIsMain() == true
				&& farm.getNickname().equals(request.nickname())
		));
	}

	@Test
	@DisplayName("농장 생성 성공 - 일반 농장으로 생성")
	void createFarm_Success_AsNormal() {
		// given
		Long userId = 1L;
		CreateRequest request = createValidCreateRequest(false); // 일반 농장으로 요청

		given(farmRepository.countByUserId(userId)).willReturn(1L); // 기존 농장 있음
		given(farmRepository.save(any(Farm.class))).willAnswer(invocation -> invocation.getArgument(0));

		// when
		farmService.createFarm(request, userId);

		// then
		verify(farmRepository).countByUserId(userId);
		verify(farmRepository, never()).updateAllIsMainToFalse(userId); // 메인 변경 안함
		verify(farmRepository).save(argThat(farm ->
			farm.getIsMain() == false
				&& farm.getNickname().equals(request.nickname())
		));
	}

	@Test
	@DisplayName("농장 생성 실패 - 잘못된 날짜 범위")
	void createFarm_Fail_InvalidDateRange() {
		// given
		Long userId = 1L;
		CreateRequest request = new CreateRequest(
			new BigDecimal("37.123456"),
			new BigDecimal("127.123456"),
			"서울시 강남구",
			"테스트농장",
			LocalDate.now().plusDays(10), // 시작일이 종료일보다 늦음
			LocalDate.now(), // 종료일이 시작일보다 빠름
			false
		);

		// when & then
		assertThatThrownBy(() -> farmService.createFarm(request, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(FarmErrorCode.INVALID_DATE_RANGE);

		verify(farmRepository, never()).save(any());
	}

	@Test
	@DisplayName("농장 수정 성공")
	void updateFarm_Success() {
		// given
		Long farmId = 1L;
		Long userId = 1L;
		UpdateRequest request = createValidUpdateRequest();
		Farm mockFarm = createMockFarm(farmId, "원래농장", false);

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.of(mockFarm));

		// when
		farmService.updateFarm(farmId, userId, request);

		// then
		verify(farmRepository).findByIdAndUserId(farmId, userId);
		verify(mockFarm).updateWith(
			request.latitude(),
			request.longitude(),
			request.address(),
			request.nickname(),
			request.startDate(),
			request.endDate()
		);
	}

	@Test
	@DisplayName("농장 수정 실패 - 잘못된 날짜 범위")
	void updateFarm_Fail_InvalidDateRange() {
		// given
		Long farmId = 1L;
		Long userId = 1L;
		UpdateRequest request = new UpdateRequest(
			new BigDecimal("37.123456"),
			new BigDecimal("127.123456"),
			"서울시 강남구",
			"테스트농장",
			LocalDate.now().plusDays(10), // 시작일이 종료일보다 늦음
			LocalDate.now() // 종료일이 시작일보다 빠름
		);
		Farm mockFarm = createMockFarm(farmId, "원래농장", false);

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.of(mockFarm));

		// when & then
		assertThatThrownBy(() -> farmService.updateFarm(farmId, userId, request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(FarmErrorCode.INVALID_DATE_RANGE);

		verify(farmRepository).findByIdAndUserId(farmId, userId);
		verify(mockFarm, never()).updateWith(any(), any(), any(), any(), any(), any());
	}

	@Test
	@DisplayName("농장 삭제 성공 - 메인 농장 삭제 시 다른 농장을 메인으로 설정")
	void deleteFarm_Success_MainFarm() {
		// given
		Long farmId = 1L;
		Long userId = 1L;
		Farm mockMainFarm = createMockFarm(farmId, "메인농장", true);
		Farm mockLatestFarm = createMockFarm(2L, "최신농장", false);

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.of(mockMainFarm));
		given(farmRepository.countByUserId(userId)).willReturn(1L); // 삭제 후 1개 남음
		given(farmRepository.findLatestByUserId(userId))
			.willReturn(Optional.of(mockLatestFarm));

		// when
		farmService.deleteFarm(farmId, userId);

		// then
		verify(mockMainFarm).softDelete();
		verify(farmRepository).countByUserId(userId);
		verify(farmRepository).updateAllIsMainToFalse(userId);
		verify(farmRepository).updateIsMainToTrue(mockLatestFarm.getId(), userId);
	}

	@Test
	@DisplayName("농장 삭제 성공 - 일반 농장 삭제")
	void deleteFarm_Success_NormalFarm() {
		// given
		Long farmId = 1L;
		Long userId = 1L;
		Farm mockNormalFarm = createMockFarm(farmId, "일반농장", false);

		given(farmRepository.findByIdAndUserId(farmId, userId))
			.willReturn(Optional.of(mockNormalFarm));

		// when
		farmService.deleteFarm(farmId, userId);

		// then
		verify(mockNormalFarm).softDelete();
		verify(farmRepository, never()).countByUserId(userId); // 메인 농장이 아니므로 체크하지 않음
		verify(farmRepository, never()).updateAllIsMainToFalse(userId);
		verify(farmRepository, never()).updateIsMainToTrue(any(), any());
	}

	@Test
	@DisplayName("메인 농장 변경 성공")
	void changeMainFarm_Success() {
		// given
		Long farmId = 1L;
		Long userId = 1L;

		given(farmRepository.existsByIdAndUserId(farmId, userId)).willReturn(true);

		// when
		farmService.changeMainFarm(farmId, userId);

		// then
		verify(farmRepository).existsByIdAndUserId(farmId, userId);
		verify(farmRepository).updateAllIsMainToFalse(userId);
		verify(farmRepository).updateIsMainToTrue(farmId, userId);
	}

	@Test
	@DisplayName("메인 농장 변경 실패 - 농장 없음")
	void changeMainFarm_Fail_FarmNotFound() {
		// given
		Long farmId = 999L;
		Long userId = 1L;

		given(farmRepository.existsByIdAndUserId(farmId, userId)).willReturn(false);

		// when & then
		assertThatThrownBy(() -> farmService.changeMainFarm(farmId, userId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(FarmErrorCode.FARM_NOT_FOUND);

		verify(farmRepository).existsByIdAndUserId(farmId, userId);
		verify(farmRepository, never()).updateAllIsMainToFalse(any());
		verify(farmRepository, never()).updateIsMainToTrue(any(), any());
	}

	// Helper methods
	private Farm createMockFarm(Long id, String nickname, boolean isMain) {
		Farm mockFarm = mock(Farm.class);
		given(mockFarm.getId()).willReturn(id);
		given(mockFarm.getNickname()).willReturn(nickname);
		given(mockFarm.getIsMain()).willReturn(isMain);
		given(mockFarm.isMain()).willReturn(isMain);
		given(mockFarm.getLatitude()).willReturn(new BigDecimal("37.123456"));
		given(mockFarm.getLongitude()).willReturn(new BigDecimal("127.123456"));
		given(mockFarm.getAddress()).willReturn("서울시 강남구");
		given(mockFarm.getStartDate()).willReturn(LocalDate.now());
		given(mockFarm.getEndDate()).willReturn(LocalDate.now().plusDays(365));
		return mockFarm;
	}

	private CreateRequest createValidCreateRequest(boolean isMain) {
		return new CreateRequest(
			new BigDecimal("37.123456"),
			new BigDecimal("127.123456"),
			"서울시 강남구",
			"테스트농장",
			LocalDate.now(),
			LocalDate.now().plusDays(365),
			isMain
		);
	}

	private UpdateRequest createValidUpdateRequest() {
		return new UpdateRequest(
			new BigDecimal("37.654321"),
			new BigDecimal("127.654321"),
			"서울시 서초구",
			"수정된농장",
			LocalDate.now(),
			LocalDate.now().plusDays(400)
		);
	}
}
