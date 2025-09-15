package com.example.tium.crop.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.crop.dto.request.CropRefRequest;
import com.example.tium.crop.dto.response.CropRefResponse;
import com.example.tium.crop.entity.CropRef;
import com.example.tium.crop.repository.CropRefRepository;

import lombok.RequiredArgsConstructor;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class CropRefService {

	private final CropRefRepository cropRefRepository;

	public List<CropRefResponse> getAllCropRefs() {
		List<CropRef> cropRefs = cropRefRepository.findAll();
		return cropRefs.stream()
			.map(CropRefResponse::from)
			.collect(Collectors.toList());
	}

	@Transactional
	public void createCropRef(CropRefRequest request) {
		CropRef cropRef = CropRef.builder()
			.category(request.category())
			.species(request.species())
			.build();

		cropRefRepository.save(cropRef);
	}
}
