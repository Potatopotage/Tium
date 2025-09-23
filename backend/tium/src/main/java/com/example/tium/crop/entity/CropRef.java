package com.example.tium.crop.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "crop_ref")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class CropRef {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;

	@Column(name = "categories", nullable = false)
	private Long categories;

	@Column(name = "crop_name", nullable = false)
	private String cropName;

	@Column(name = "sowing_time", nullable = false)
	private String sowingTime;

	@Column(name = "growth_period", nullable = false)
	private Integer growthPeriod;

	@Column(name = "difficulty", nullable = false, columnDefinition = "TINYINT")
	private Integer difficulty;

	@Column(name = "visit_cycle", nullable = false, columnDefinition = "TINYINT")
	private Integer visitCycle;

	@Column(name = "image_url")
	private String imageUrl;

	public void updateImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
}
