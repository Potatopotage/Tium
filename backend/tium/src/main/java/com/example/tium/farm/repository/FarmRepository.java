package com.example.tium.farm.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.tium.farm.entity.Farm;

public interface FarmRepository extends JpaRepository<Farm, Long> {

	@Query("SELECT f FROM Farm f WHERE f.userId = :userId AND f.deletedAt IS NULL ORDER BY f.isMain DESC, f.id ASC")
	List<Farm> findByUserIdOrderByIsMainDescIdAsc(@Param("userId") Long userId);

	@Query("SELECT f FROM Farm f WHERE f.userId = :userId AND f.deletedAt IS NULL ORDER BY f.createdAt DESC LIMIT 1")
	Optional<Farm> findLatestByUserId(@Param("userId") Long userId);

	@Query("SELECT f FROM Farm f WHERE f.userId = :userId AND f.isMain = true AND f.deletedAt IS NULL")
	Optional<Farm> findByUserIdAndIsMainTrue(@Param("userId") Long userId);

	@Query("SELECT f FROM Farm f WHERE f.id = :farmId AND f.userId = :userId AND f.deletedAt IS NULL")
	Optional<Farm> findByIdAndUserId(@Param("farmId") Long farmId, @Param("userId") Long userId);

	@Query("SELECT COUNT(f) FROM Farm f WHERE f.userId = :userId AND f.deletedAt IS NULL")
	long countByUserId(@Param("userId") Long userId);

	@Modifying
	@Query("UPDATE Farm f SET f.isMain = false WHERE f.userId = :userId AND f.deletedAt IS NULL")
	void updateAllIsMainToFalse(@Param("userId") Long userId);

	@Modifying
	@Query("UPDATE Farm f SET f.isMain = true WHERE f.id = :farmId AND f.userId = :userId AND f.deletedAt IS NULL")
	void updateIsMainToTrue(@Param("farmId") Long farmId, @Param("userId") Long userId);

	@Query("SELECT CASE WHEN COUNT(f) > 0 THEN true ELSE false END "
		+ "FROM Farm f WHERE f.id = :farmId AND f.userId = :userId AND f.deletedAt IS NULL")
	boolean existsByIdAndUserId(@Param("farmId") Long farmId, @Param("userId") Long userId);
}
