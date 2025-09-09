package com.example.tium.user.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.tium.user.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

	@Query("SELECT u FROM User u WHERE u.deletedAt IS NULL")
	List<User> findActiveUsers();

	@Query("SELECT u FROM User u WHERE u.email = :email AND u.deletedAt IS NULL")
	Optional<User> findByEmail(@Param("email") String email);

	@Query("SELECT u FROM User u WHERE u.id = :id AND u.deletedAt IS NULL")
	Optional<User> findActiveById(@Param("id") Long id);

	@Query("SELECT COUNT(u) > 0 FROM User u WHERE u.email = :email AND u.deletedAt IS NULL")
	boolean existsByEmail(@Param("email") String email);

	// 모든 사용자 (삭제된 것 포함)
	@Override
	List<User> findAll();

	// ID로 조회 (삭제된 것 포함)
	@Override
	Optional<User> findById(Long id);
}
