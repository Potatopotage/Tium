package com.example.tium.crop.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.exception.CropErrorCode;
import com.example.tium.crop.repository.CropCategoryRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CropCategoryService {

	private final CropCategoryRepository cropCategoryRepository;

	public List<String> getCropCategories(CropRef cropRef) {
		List<String> categories = new ArrayList<>();

		for (long bit = 1; (1L << bit) <= cropRef.getCategories(); bit++) {
			if ((cropRef.getCategories() & (1L << bit)) != 0) {
				categories.add(cropCategoryRepository.findById(bit)
					.orElseThrow(() -> new BusinessException(CropErrorCode.CATEGORY_NOT_FOUND))
					.getName());
			}
		}

		return categories;
	}
}
