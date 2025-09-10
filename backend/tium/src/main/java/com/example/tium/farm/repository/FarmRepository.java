package com.example.tium.farm.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.tium.farm.entity.Farm;

@Repository
public interface FarmRepository extends JpaRepository<Farm, Long> {

	List<Farm> findByUserIdOrderByIsMainDescIdAsc(Long userId);

	Optional<Farm> findByUserIdAndIsMainTrue(Long userId);

	Optional<Farm> findByIdAndUserId(Long farmId, Long userId);

	long countByUserId(Long userId);

	@Modifying
	@Query("UPDATE Farm f SET f.isMain = false WHERE f.userId = :userId")
	void updateAllIsMainToFalse(@Param("userId") Long userId);

	@Modifying
	@Query("UPDATE Farm f SET f.isMain = true WHERE f.id = :farmId AND f.userId = :userId")
	void updateIsMainToTrue(@Param("farmId") Long farmId, @Param("userId") Long userId);

	boolean existsByIdAndUserId(Long farmId, Long userId);
}
