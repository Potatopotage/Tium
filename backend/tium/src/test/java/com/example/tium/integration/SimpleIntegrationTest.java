package com.example.tium.integration;

import static org.assertj.core.api.Assertions.*;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import com.example.tium.config.EmbeddedRedisConfig;
import com.example.tium.farm.entity.Farm;
import com.example.tium.farm.repository.FarmRepository;
import com.example.tium.user.entity.Gender;
import com.example.tium.user.entity.User;
import com.example.tium.user.repository.UserRepository;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.NONE)
@ActiveProfiles("test")
@Import({EmbeddedRedisConfig.class, com.example.tium.config.TestConfig.class})
@Transactional
@DisplayName("Simple Integration Test")
class SimpleIntegrationTest {

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private FarmRepository farmRepository;

	@Test
	@DisplayName("사용자 생성 및 농장 생성 통합 테스트")
	void createUserAndFarm_Success() {
		// Given
		User user = User.builder()
			.email("integration@test.com")
			.password("password123")
			.nickname("integrationuser")
			.gender(Gender.M)
			.build();

		// When
		User savedUser = userRepository.save(user);

		// Then
		assertThat(savedUser.getId()).isNotNull();
		assertThat(savedUser.getEmail()).isEqualTo("integration@test.com");
		assertThat(savedUser.getNickname()).isEqualTo("integrationuser");
		assertThat(savedUser.getGender()).isEqualTo(Gender.M);

		// Given - Create farm for the user
		Farm farm = Farm.builder()
			.latitude(BigDecimal.valueOf(37.5665))
			.longitude(BigDecimal.valueOf(126.9780))
			.address("Seoul, Korea")
			.nickname("Test Farm")
			.startDate(LocalDate.now())
			.userId(savedUser.getId())
			.isMain(true)
			.build();

		// When
		Farm savedFarm = farmRepository.save(farm);

		// Then
		assertThat(savedFarm.getId()).isNotNull();
		assertThat(savedFarm.getNickname()).isEqualTo("Test Farm");
		assertThat(savedFarm.getAddress()).isEqualTo("Seoul, Korea");
		assertThat(savedFarm.getUserId()).isEqualTo(savedUser.getId());
		assertThat(savedFarm.isMain()).isTrue();
	}

	@Test
	@DisplayName("사용자 조회 테스트")
	void findUser_Success() {
		// Given
		User user = User.builder()
			.email("find@test.com")
			.password("password123")
			.nickname("finduser")
			.gender(Gender.F)
			.build();
		userRepository.save(user);

		// When
		User foundUser = userRepository.findByEmail("find@test.com").orElse(null);

		// Then
		assertThat(foundUser).isNotNull();
		assertThat(foundUser.getEmail()).isEqualTo("find@test.com");
		assertThat(foundUser.getNickname()).isEqualTo("finduser");
		assertThat(foundUser.getGender()).isEqualTo(Gender.F);
	}

	@Test
	@DisplayName("농장 조회 테스트")
	void findFarmsByUser_Success() {
		// Given
		User user = User.builder()
			.email("farms@test.com")
			.password("password123")
			.nickname("farmsuser")
			.gender(Gender.M)
			.build();
		User savedUser = userRepository.save(user);

		Farm farm1 = Farm.builder()
			.latitude(BigDecimal.valueOf(37.5665))
			.longitude(BigDecimal.valueOf(126.9780))
			.address("Farm Address 1")
			.nickname("Farm 1")
			.startDate(LocalDate.now())
			.userId(savedUser.getId())
			.isMain(true)
			.build();

		Farm farm2 = Farm.builder()
			.latitude(BigDecimal.valueOf(35.1796))
			.longitude(BigDecimal.valueOf(129.0756))
			.address("Farm Address 2")
			.nickname("Farm 2")
			.startDate(LocalDate.now())
			.userId(savedUser.getId())
			.isMain(false)
			.build();

		farmRepository.save(farm1);
		farmRepository.save(farm2);

		// When
		var farms = farmRepository.findAll().stream().filter(f -> f.getUserId().equals(savedUser.getId())).toList();

		// Then
		assertThat(farms).hasSize(2);
		assertThat(farms).extracting("nickname").containsExactlyInAnyOrder("Farm 1", "Farm 2");
	}

	@Test
	@DisplayName("Spring Context 로드 테스트")
	void contextLoads() {
		// Test that the application context loads successfully with all beans
		assertThat(userRepository).isNotNull();
		assertThat(farmRepository).isNotNull();
	}
}
