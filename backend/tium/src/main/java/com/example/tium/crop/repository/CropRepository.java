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

	@Query("SELECT c FROM Crop c WHERE c.id = :cropId AND c.deletedAt IS NULL")
	Optional<Crop> findByIdAndActive(@Param("cropId") Long cropId);

	@Query("SELECT c FROM Crop c WHERE c.id = :cropId AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	Optional<Crop> findByIdAndFarmIdActive(@Param("cropId") Long cropId, @Param("farmId") Long farmId);

	@Query("SELECT c FROM Crop c WHERE c.user.id = :userId AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	List<Crop> findByUserIdAndFarmIdActive(@Param("userId") Long userId, @Param("farmId") Long farmId);

	@Query("SELECT c FROM Crop c WHERE c.id IN :cropIds AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	List<Crop> findByIdsAndFarmIdActive(@Param("cropIds") List<Long> cropIds, @Param("farmId") Long farmId);

	@Query("SELECT c FROM Crop c "
		+ "WHERE c.user.id = :userId AND c.cropStatus = :status AND c.farm.id = :farmId AND c.deletedAt IS NULL")
	List<Crop> findByUserIdAndCropStatusAndFarmIdActive(@Param("userId") Long userId,
		@Param("status") String status,
		@Param("farmId") Long farmId);

	@Query("SELECT c FROM Crop c WHERE c.user.id = :userId AND c.cropStatus = :status AND c.deletedAt IS NULL")
	List<Crop> findByCropStatus(@Param("userId") Long userId,
		@Param("status") String status);
}
