package com.example.tium.task.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.tium.task.entity.Task;

public interface TaskRepository extends JpaRepository<Task, Long> {

	List<Task> findAllByCropIdOrderByWeekAsc(Long cropId);

	Optional<Task> findByCropIdAndWeek(Long cropId, Integer week);
}
