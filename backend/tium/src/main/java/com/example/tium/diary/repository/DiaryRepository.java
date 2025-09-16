package com.example.tium.diary.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.tium.diary.entity.Diary;

@Repository
public interface DiaryRepository extends JpaRepository<Diary, Long> {

	@Query("SELECT d FROM Diary d WHERE d.id = :id AND d.deletedAt IS NULL")
	Optional<Diary> findByIdAndNotDeleted(@Param("id") Long id);

	@Query("SELECT d FROM Diary d WHERE d.crop.id = :cropId AND d.deletedAt IS NULL ORDER BY d.createdAt DESC")
	List<Diary> findByCropIdAndNotDeleted(@Param("cropId") Long cropId);
}
