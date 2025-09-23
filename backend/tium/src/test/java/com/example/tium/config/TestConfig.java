package com.example.tium.config;

import org.mockito.Mockito;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Primary;
import org.springframework.context.annotation.Profile;

import com.example.tium.common.util.MinioImageUtil;

@TestConfiguration
@Profile("test")
public class TestConfig {

	@Bean
	@Primary
	public MinioImageUtil mockMinioImageUtil() {
		MinioImageUtil mock = Mockito.mock(MinioImageUtil.class);
		Mockito.when(mock.uploadImage(Mockito.any())).thenReturn("test-image-url.jpg");
		return mock;
	}
}
