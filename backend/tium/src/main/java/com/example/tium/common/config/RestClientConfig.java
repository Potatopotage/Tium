package com.example.tium.common.config;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

@Configuration
public class RestClientConfig {

	// 단위 : second
	private final int connectionTimeout = 30;
	private final int readTimeout = 60;

	@Value("${ai.api-key}")
	private String aiApiKey;

	@Bean
	public RestClient restClient() {
		SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();

		requestFactory.setConnectTimeout(Duration.ofSeconds(connectionTimeout));
		requestFactory.setReadTimeout(Duration.ofSeconds(readTimeout));

		return RestClient.builder()
			.requestFactory(requestFactory)
			.defaultHeader("x-api-key", aiApiKey)
			.build();
	}

}
