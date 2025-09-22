package com.example.tium.recommend.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.tium.crop.entity.CropRef;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "survey")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Survey {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id", nullable = false)
	private Long id;

	@Column(name = "cultivation_period_months", nullable = false)
	private Integer cultivationPeriodMonths;

	@Column(name = "preferred_crop_types", nullable = false)
	private Long preferredCropTypes;

	@Column(name = "non_preferred_crop_types", nullable = false)
	private Long nonPreferredCropTypes;

	@Column(name = "difficulty_level", nullable = false, columnDefinition = "TINYINT")
	private Integer difficultyLevel;

	@Column(name = "companion_type", nullable = false, columnDefinition = "TINYINT")
	private Integer companionType;

	@Column(name = "expected_visit_frequency_per_week", nullable = false, columnDefinition = "TINYINT")
	private Integer expectedVisitFrequencyPerWeek;

	@Column(name = "created_at", nullable = false)
	private LocalDate createdAt;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "crop_ref_id")
	private CropRef cropRef;

	@PrePersist
	protected void onCreate() {
		this.createdAt = LocalDate.now();
	}

	public void updateCropRef(CropRef cropRef) {
		this.cropRef = cropRef;
	}

}
