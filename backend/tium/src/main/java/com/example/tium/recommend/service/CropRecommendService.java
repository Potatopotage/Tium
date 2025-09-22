package com.example.tium.recommend.service;

import com.example.tium.recommend.dto.response.CropRecommendListResponse;
import com.example.tium.recommend.entity.Survey;

public interface CropRecommendService {

	CropRecommendListResponse recommendCrop(Long userId, Long farmId, Survey survey);

}
