package com.example.tium.farm.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.example.tium.user.entity.User;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "farm")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
public class Farm {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "고유 키")
	private Long id;

	@Column(name = "위도", precision = 10, scale = 6, nullable = false)
	private BigDecimal latitude;

	@Column(name = "경도", precision = 10, scale = 6, nullable = false)
	private BigDecimal longitude;

	@Column(name = "주소", length = 256)
	private String address;

	@Column(name = "별명", length = 20)
	private String nickname;

	@Column(name = "시작 날짜", nullable = false)
	private LocalDate startDate;

	@Column(name = "종료 날짜")
	private LocalDate endDate;

	@Column(name = "메인 농장 여부")
	private Boolean isMain;

	@Column(name = "사용자 키", nullable = false, insertable = false, updatable = false)
	private Long userId;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "사용자 키")
	private User user;

	@Column(name = "방문 주기")
	private Byte visitCycle;

	@Column(name = "관리인원수")
	private Byte workers;

	public boolean isActive() {
		return endDate == null || endDate.isAfter(LocalDate.now());
	}

	public boolean isMain() {
		return isMain != null && isMain;
	}

	public void updateNickname(String nickname) {
		this.nickname = nickname;
	}

	public void updateStartDate(LocalDate startDate) {
		this.startDate = startDate;
	}

	public void updateEndDate(LocalDate endDate) {
		this.endDate = endDate;
	}

	public void updateWorkers(Byte workers) {
		this.workers = workers;
	}

	public void updateIsMain(Boolean isMain) {
		this.isMain = isMain;
	}
}
