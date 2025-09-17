package com.example.tium.recommend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.tium.recommend.entity.Survey;

@Repository
public interface SurveyRepository extends JpaRepository<Survey, Long> {

}
