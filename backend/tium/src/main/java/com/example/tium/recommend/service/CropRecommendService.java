package com.example.tium.recommend.service;

import java.util.List;

import com.example.tium.recommend.dto.response.CropRecommendResponse;
import com.example.tium.recommend.entity.Survey;

public interface CropRecommendService {

	List<CropRecommendResponse> recommendCrop(Long userId, Long farmId, Survey survey);

}
