package com.example.tium.crop;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.*;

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
import com.example.tium.crop.dto.request.CropRequest;
import com.example.tium.crop.dto.request.CropUpdateRequest;
import com.example.tium.crop.dto.response.CropResponse;
import com.example.tium.crop.entity.Crop;
import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.exception.CropErrorCode;
import com.example.tium.crop.repository.CropRefRepository;
import com.example.tium.crop.repository.CropRepository;
import com.example.tium.crop.service.CropCategoryService;
import com.example.tium.crop.service.CropService;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.user.entity.User;
import com.example.tium.user.repository.UserRepository;

@ExtendWith(MockitoExtension.class)
@DisplayName("CropService 단위 테스트")
@MockitoSettings(strictness = Strictness.LENIENT)
public class CropServiceTest {

	@Mock
	private CropRepository cropRepository;

	@Mock
	private FarmRepository farmRepository;

	@Mock
	private UserRepository userRepository;

	@Mock
	private CropRefRepository cropRefRepository;

	@Mock
	private CropCategoryService cropCategoryService;

	@InjectMocks
	private CropService cropService;

	@Test
	@DisplayName("작물 생성 성공")
	void createCrop_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropRefId = 1L;

		CropRequest request = new CropRequest(
			LocalDate.now(),
			LocalDate.now().plusDays(60),
			"PROGRESS",
			"테스트작물",
			cropRefId,
			null
		);

		Farm mockFarm = createMockFarm(farmId);
		User mockUser = createMockUser(userId);
		CropRef mockCropRef = createMockCropRef(cropRefId);
		Crop mockCrop = createMockCrop(1L, userId, farmId, cropRefId);

		given(farmRepository.findById(farmId)).willReturn(Optional.of(mockFarm));
		given(userRepository.findById(userId)).willReturn(Optional.of(mockUser));
		given(cropRefRepository.findById(cropRefId)).willReturn(Optional.of(mockCropRef));
		given(cropRepository.save(any(Crop.class))).willReturn(mockCrop);

		// when
		cropService.createCrop(userId, farmId, request);

		// then
		verify(farmRepository).findById(farmId);
		verify(userRepository).findById(userId);
		verify(cropRefRepository).findById(cropRefId);
		verify(cropRepository).save(argThat(crop ->
			crop.getPlantingDate().equals(request.plantingDate())
				&& crop.getCropStatus().equals("PROGRESS")
				&& crop.getCropAlias().equals(request.cropAlias())
		));
	}

	@Test
	@DisplayName("작물 생성 실패 - 농장 없음")
	void createCrop_Fail_FarmNotFound() {
		// given
		Long userId = 1L;
		Long farmId = 999L;
		CropRequest request = createValidCropRequest();

		given(farmRepository.findById(farmId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> cropService.createCrop(userId, farmId, request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.FARM_NOT_FOUND);

		verify(farmRepository).findById(farmId);
		verify(userRepository, never()).findById(any());
		verify(cropRepository, never()).save(any());
	}

	@Test
	@DisplayName("작물 생성 실패 - 사용자 없음")
	void createCrop_Fail_UserNotFound() {
		// given
		Long userId = 999L;
		Long farmId = 1L;
		CropRequest request = createValidCropRequest();
		Farm mockFarm = createMockFarm(farmId);

		given(farmRepository.findById(farmId)).willReturn(Optional.of(mockFarm));
		given(userRepository.findById(userId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> cropService.createCrop(userId, farmId, request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.USER_NOT_FOUND);

		verify(farmRepository).findById(farmId);
		verify(userRepository).findById(userId);
		verify(cropRepository, never()).save(any());
	}

	@Test
	@DisplayName("작물 생성 실패 - 작물 참조 정보 없음")
	void createCrop_Fail_CropRefNotFound() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropRefId = 999L;
		CropRequest request = new CropRequest(
			LocalDate.now(), null, "PROGRESS", "테스트작물", cropRefId, null
		);

		Farm mockFarm = createMockFarm(farmId);
		User mockUser = createMockUser(userId);

		given(farmRepository.findById(farmId)).willReturn(Optional.of(mockFarm));
		given(userRepository.findById(userId)).willReturn(Optional.of(mockUser));
		given(cropRefRepository.findById(cropRefId)).willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> cropService.createCrop(userId, farmId, request))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.CROP_REF_NOT_FOUND);

		verify(farmRepository).findById(farmId);
		verify(userRepository).findById(userId);
		verify(cropRefRepository).findById(cropRefId);
		verify(cropRepository, never()).save(any());
	}

	@Test
	@DisplayName("작물 조회 성공")
	void getCropByIdAndFarm_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 1L;
		Long cropRefId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId, farmId, cropRefId);
		CropRef mockCropRef = createMockCropRef(cropRefId);
		List<String> mockCategories = List.of("엽채류", "과채류");

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.of(mockCrop));
		given(cropRefRepository.findById(cropRefId))
			.willReturn(Optional.of(mockCropRef));
		given(cropCategoryService.getCropCategories(mockCropRef))
			.willReturn(mockCategories);

		// when
		CropResponse result = cropService.getCropByIdAndFarm(userId, farmId, cropId);

		// then
		assertThat(result.id()).isEqualTo(cropId);
		assertThat(result.userId()).isEqualTo(userId);
		assertThat(result.farmId()).isEqualTo(farmId);

		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
		verify(cropRefRepository).findById(cropRefId);
		verify(cropCategoryService).getCropCategories(mockCropRef);
	}

	@Test
	@DisplayName("작물 조회 실패 - 작물 없음")
	void getCropByIdAndFarm_Fail_CropNotFound() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 999L;

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.empty());

		// when & then
		assertThatThrownBy(() -> cropService.getCropByIdAndFarm(userId, farmId, cropId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.CROP_NOT_FOUND);

		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
	}

	@Test
	@DisplayName("작물 조회 실패 - 권한 없음")
	void getCropByIdAndFarm_Fail_AccessDenied() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 1L;
		Long cropRefId = 1L;
		Long otherUserId = 2L; // 다른 사용자의 작물

		Crop mockCrop = createMockCrop(cropId, otherUserId, farmId, cropRefId);

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.of(mockCrop));

		// when & then
		assertThatThrownBy(() -> cropService.getCropByIdAndFarm(userId, farmId, cropId))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.CROP_ACCESS_DENIED);

		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
	}

	@Test
	@DisplayName("농장별 작물 목록 조회 성공")
	void getCropsByUserAndFarm_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;

		List<Crop> mockCrops = List.of(
			createMockCrop(1L, userId, farmId, 1L),
			createMockCrop(2L, userId, farmId, 2L)
		);

		CropRef mockCropRef = createMockCropRef(1L);
		List<String> mockCategories = List.of("엽채류");

		given(farmRepository.existsById(farmId)).willReturn(true);
		given(cropRepository.findByUserIdAndFarmIdActive(userId, farmId))
			.willReturn(mockCrops);
		given(cropRefRepository.findById(any())).willReturn(Optional.of(mockCropRef));
		given(cropCategoryService.getCropCategories(any())).willReturn(mockCategories);

		// when
		List<CropResponse> result = cropService.getCropsByUserAndFarm(userId, farmId);

		// then
		assertThat(result).hasSize(2);
		assertThat(result.get(0).userId()).isEqualTo(userId);
		assertThat(result.get(1).userId()).isEqualTo(userId);

		verify(farmRepository).existsById(farmId);
		verify(cropRepository).findByUserIdAndFarmIdActive(userId, farmId);
	}

	@Test
	@DisplayName("상태별 작물 조회 성공")
	void getCropsByStatusAndUserFarm_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		String status = "PROGRESS";

		List<Crop> mockCrops = List.of(createMockCrop(1L, userId, farmId, 1L));
		CropRef mockCropRef = createMockCropRef(1L);
		List<String> mockCategories = List.of("엽채류");

		given(farmRepository.existsById(farmId)).willReturn(true);
		given(cropRepository.findByUserIdAndCropStatusAndFarmIdActive(userId, status, farmId))
			.willReturn(mockCrops);
		given(cropRefRepository.findById(any())).willReturn(Optional.of(mockCropRef));
		given(cropCategoryService.getCropCategories(any())).willReturn(mockCategories);

		// when
		List<CropResponse> result = cropService.getCropsByStatusAndUserFarm(userId, farmId, status);

		// then
		assertThat(result).hasSize(1);
		assertThat(result.get(0).cropStatus()).isEqualTo("PROGRESS");

		verify(farmRepository).existsById(farmId);
		verify(cropRepository).findByUserIdAndCropStatusAndFarmIdActive(userId, status, farmId);
	}

	@Test
	@DisplayName("상태별 작물 조회 실패 - 잘못된 상태")
	void getCropsByStatusAndUserFarm_Fail_InvalidStatus() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		String invalidStatus = "INVALID_STATUS";

		given(farmRepository.existsById(farmId)).willReturn(true);

		// when & then
		assertThatThrownBy(() -> cropService.getCropsByStatusAndUserFarm(userId, farmId, invalidStatus))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.INVALID_CROP_STATUS);

		verify(farmRepository).existsById(farmId);
		verify(cropRepository, never()).findByUserIdAndCropStatusAndFarmIdActive(any(), any(), any());
	}

	@Test
	@DisplayName("작물 정보 수정 성공")
	void updateCrop_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 1L;

		CropUpdateRequest request = new CropUpdateRequest(
			LocalDate.now().minusDays(5),
			LocalDate.now().plusDays(55),
			"SICK",
			"수정된작물"
		);

		Crop mockCrop = createMockCrop(cropId, userId, farmId, 1L);

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.of(mockCrop));
		given(cropRepository.save(mockCrop)).willReturn(mockCrop);

		// when
		cropService.updateCrop(userId, farmId, cropId, request);

		// then
		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
		verify(mockCrop).updateInfo(
			request.plantingDate(),
			request.harvestDate(),
			request.cropStatus(),
			request.cropAlias()
		);
		verify(cropRepository).save(mockCrop);
	}

	@Test
	@DisplayName("작물 상태 변경 성공")
	void updateCropStatus_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 1L;
		String newStatus = "HARVESTED";

		Crop mockCrop = createMockCrop(cropId, userId, farmId, 1L);
		given(mockCrop.getCropStatus()).willReturn("PROGRESS"); // 현재 상태

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.of(mockCrop));
		given(cropRepository.save(mockCrop)).willReturn(mockCrop);

		// when
		cropService.updateCropStatus(userId, farmId, cropId, newStatus);

		// then
		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
		verify(mockCrop).updateStatus(newStatus);
		verify(cropRepository).save(mockCrop);
	}

	@Test
	@DisplayName("작물 상태 변경 실패 - 이미 수확된 작물")
	void updateCropStatus_Fail_AlreadyHarvested() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 1L;
		String newStatus = "PROGRESS";

		Crop mockCrop = createMockCrop(cropId, userId, farmId, 1L);
		given(mockCrop.getCropStatus()).willReturn("HARVESTED"); // 이미 수확됨

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.of(mockCrop));

		// when & then
		assertThatThrownBy(() -> cropService.updateCropStatus(userId, farmId, cropId, newStatus))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.CROP_ALREADY_HARVESTED);

		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
		verify(mockCrop, never()).updateStatus(any());
		verify(cropRepository, never()).save(any());
	}

	@Test
	@DisplayName("작물 삭제 성공")
	void deleteCrop_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		Long cropId = 1L;

		Crop mockCrop = createMockCrop(cropId, userId, farmId, 1L);

		given(cropRepository.findByIdAndFarmIdActive(cropId, farmId))
			.willReturn(Optional.of(mockCrop));
		given(cropRepository.save(mockCrop)).willReturn(mockCrop);

		// when
		cropService.deleteCrop(userId, farmId, cropId);

		// then
		verify(cropRepository).findByIdAndFarmIdActive(cropId, farmId);
		verify(mockCrop).softDelete();
		verify(cropRepository).save(mockCrop);
	}

	@Test
	@DisplayName("작물 일괄 삭제 성공")
	void deleteCrops_Success() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		List<Long> cropIds = List.of(1L, 2L, 3L);

		List<Crop> mockCrops = List.of(
			createMockCrop(1L, userId, farmId, 1L),
			createMockCrop(2L, userId, farmId, 1L),
			createMockCrop(3L, userId, farmId, 1L)
		);

		given(cropRepository.findByIdsAndFarmIdActive(cropIds, farmId))
			.willReturn(mockCrops);
		given(cropRepository.saveAll(mockCrops)).willReturn(mockCrops);

		// when
		cropService.deleteCrops(userId, farmId, cropIds);

		// then
		verify(cropRepository).findByIdsAndFarmIdActive(cropIds, farmId);
		mockCrops.forEach(crop -> verify(crop).softDelete());
		verify(cropRepository).saveAll(mockCrops);
	}

	@Test
	@DisplayName("작물 일괄 삭제 실패 - 빈 목록")
	void deleteCrops_Fail_EmptyList() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		List<Long> emptyCropIds = List.of();

		// when & then
		assertThatThrownBy(() -> cropService.deleteCrops(userId, farmId, emptyCropIds))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.INVALID_CROP_IDS);

		verify(cropRepository, never()).findByIdsAndFarmIdActive(any(), any());
	}

	@Test
	@DisplayName("작물 일괄 삭제 실패 - 일부 작물 없음")
	void deleteCrops_Fail_SomeCropsNotFound() {
		// given
		Long userId = 1L;
		Long farmId = 1L;
		List<Long> cropIds = List.of(1L, 2L, 999L); // 999L은 존재하지 않음

		List<Crop> mockCrops = List.of(
			createMockCrop(1L, userId, farmId, 1L),
			createMockCrop(2L, userId, farmId, 1L)
		); // 2개만 반환 (3개 요청했지만)

		given(cropRepository.findByIdsAndFarmIdActive(cropIds, farmId))
			.willReturn(mockCrops);

		// when & then
		assertThatThrownBy(() -> cropService.deleteCrops(userId, farmId, cropIds))
			.isInstanceOf(BusinessException.class)
			.extracting("errorCode")
			.isEqualTo(CropErrorCode.CROP_NOT_FOUND);

		verify(cropRepository).findByIdsAndFarmIdActive(cropIds, farmId);
		verify(cropRepository, never()).saveAll(any());
	}

	// Helper methods
	private CropRequest createValidCropRequest() {
		return new CropRequest(
			LocalDate.now(),
			LocalDate.now().plusDays(60),
			"PROGRESS",
			"테스트작물",
			1L,
			null
		);
	}

	private Farm createMockFarm(Long farmId) {
		Farm mockFarm = mock(Farm.class);
		given(mockFarm.getId()).willReturn(farmId);
		return mockFarm;
	}

	private User createMockUser(Long userId) {
		User mockUser = mock(User.class);
		given(mockUser.getId()).willReturn(userId);
		return mockUser;
	}

	private CropRef createMockCropRef(Long cropRefId) {
		CropRef mockCropRef = mock(CropRef.class);
		given(mockCropRef.getId()).willReturn(cropRefId);
		given(mockCropRef.getCropName()).willReturn("테스트작물");
		return mockCropRef;
	}

	private Crop createMockCrop(Long cropId, Long userId, Long farmId, Long cropRefId) {
		Crop mockCrop = mock(Crop.class);
		given(mockCrop.getId()).willReturn(cropId);
		given(mockCrop.getUserId()).willReturn(userId);
		given(mockCrop.getFarmId()).willReturn(farmId);
		given(mockCrop.getCropRefId()).willReturn(cropRefId);
		given(mockCrop.getPlantingDate()).willReturn(LocalDate.now());
		given(mockCrop.getCropStatus()).willReturn("PROGRESS");
		given(mockCrop.getCropAlias()).willReturn("테스트작물");
		return mockCrop;
	}
}
