package com.example.tium.crop.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.tium.crop.entity.Crop;

@Repository
public interface CropRepository extends JpaRepository<Crop, Long> {

	// 농장과 작물 ID로 활성 작물 조회
	@Query("SELECT c FROM Crop c WHERE c.id = :cropId AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	Optional<Crop> findByIdAndFarmIdActive(@Param("cropId") Long cropId, @Param("farmId") Long farmId);

	// 농장과 사용자별 활성 작물 조회
	@Query("SELECT c FROM Crop c WHERE c.user.id = :userId AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	List<Crop> findByUserIdAndFarmIdActive(@Param("userId") Long userId, @Param("farmId") Long farmId);

	// 농장별 특정 작물 ID 리스트 조회 (배치 삭제용)
	@Query("SELECT c FROM Crop c WHERE c.id IN :cropIds AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	List<Crop> findByIdsAndFarmIdActive(@Param("cropIds") List<Long> cropIds, @Param("farmId") Long farmId);

	// 사용자, 상태, 농장별 활성 작물 조회
	@Query("SELECT c FROM Crop c "
		+ "WHERE c.user.id = :userId AND c.cropStatus = :status AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	List<Crop> findByUserIdAndCropStatusAndFarmIdActive(@Param("userId") Long userId,
		@Param("status") String status,
		@Param("farmId") Long farmId);
}
