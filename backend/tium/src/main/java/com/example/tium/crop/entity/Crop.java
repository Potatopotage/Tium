package com.example.tium.crop.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.example.tium.farm.entity.Farm;
import com.example.tium.user.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "crop")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Crop {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;

	@Column(name = "planting_date")
	private LocalDate plantingDate;

	@Column(name = "harvest_date")
	private LocalDate harvestDate;

	@Column(name = "crop_status", length = 20)
	private String cropStatus;

	@Column(name = "crop_alias", length = 50)
	private String cropAlias;

	@Column(name = "last_task_recommend_time")
	private LocalDateTime lastTaskRecommendTime;

	// 중복 ID 필드들 제거하고 연관관계만 유지
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "farm_id", nullable = false)
	private Farm farm;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", nullable = false)
	private User user;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "crop_ref_id", nullable = false)
	private CropRef cropRef;

	@Column(name = "created_at", nullable = false)
	private LocalDateTime createdAt;

	@Column(name = "updated_at")
	private LocalDateTime updatedAt;

	@Column(name = "deleted_at")
	private LocalDateTime deletedAt;

	@PrePersist
	protected void onCreate() {
		LocalDateTime now = LocalDateTime.now();
		this.createdAt = now;
		this.updatedAt = now;
	}

	@PreUpdate
	protected void onUpdate() {
		this.updatedAt = LocalDateTime.now();
	}

	// 편의 메서드들
	public Long getFarmId() {
		return farm != null ? farm.getId() : null;
	}

	public Long getUserId() {
		return user != null ? user.getId() : null;
	}

	public Long getCropRefId() {
		return cropRef != null ? cropRef.getId() : null;
	}

	// 나머지 메서드들은 동일
	public void updateInfo(LocalDate plantingDate, LocalDate harvestDate,
		String cropStatus, String cropAlias) {
		if (plantingDate != null) {
			this.plantingDate = plantingDate;
		}
		if (harvestDate != null) {
			this.harvestDate = harvestDate;
		}
		if (cropStatus != null) {
			this.cropStatus = cropStatus;
		}
		if (cropAlias != null) {
			this.cropAlias = cropAlias;
		}
	}

	public void updateStatus(String newStatus) {
		this.cropStatus = newStatus;
	}

	public void softDelete() {
		this.deletedAt = LocalDateTime.now();
	}

	public boolean isDeleted() {
		return deletedAt != null;
	}

	public void updateLastRecommendTime() {
		this.lastTaskRecommendTime = LocalDateTime.now();
	}
}
