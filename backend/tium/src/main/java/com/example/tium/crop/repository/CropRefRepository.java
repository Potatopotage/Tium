package com.example.tium.crop.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.tium.crop.entity.CropRef;

@Repository
public interface CropRefRepository extends JpaRepository<CropRef, Long> {

}
