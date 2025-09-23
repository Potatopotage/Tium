package com.example.tium;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.ActiveProfiles;

import com.example.tium.config.EmbeddedRedisConfig;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.NONE)
@ActiveProfiles("test")
@Import({EmbeddedRedisConfig.class, com.example.tium.config.TestConfig.class})
@DisplayName("Tium 애플리케이션 전체 테스트")
class TiumApplicationTests {

	@Test
	@DisplayName("Spring 컨텍스트 로드 테스트")
	void contextLoads() {

	}
}
