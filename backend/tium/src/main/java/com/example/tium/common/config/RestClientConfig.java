package com.example.tium.common.config;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.http.converter.xml.MappingJackson2XmlHttpMessageConverter;
import org.springframework.web.client.RestClient;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.dataformat.xml.XmlMapper;

@Configuration
public class RestClientConfig {

	@Value("${ai.api-key}")
	private String aiApiKey;

	@Value("${ai.rag-url}")
	private String ragBaseUrl;

	@Value("${ai.yolo-url}")
	private String yoloBaseUrl;

	@Bean(name = "restClientRag")
	public RestClient restClientRag() {
		SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();

		requestFactory.setConnectTimeout(Duration.ofSeconds(30));
		requestFactory.setReadTimeout(Duration.ofSeconds(60));

		return RestClient.builder()
			.requestFactory(requestFactory)
			.defaultHeader("x-api-key", aiApiKey)
			.baseUrl(ragBaseUrl)
			.build();
	}

	@Bean(name = "restClientYolo")
	public RestClient restClientYolo() {
		SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();

		requestFactory.setConnectTimeout(Duration.ofSeconds(30));
		requestFactory.setReadTimeout(Duration.ofSeconds(60));

		return RestClient.builder()
			.requestFactory(requestFactory)
			.defaultHeader("x-api-key", aiApiKey)
			.baseUrl(yoloBaseUrl)
			.build();
	}

	@Bean(name = "restClientWeather")
	public RestClient restClientWeather() {
		HttpComponentsClientHttpRequestFactory factory = new HttpComponentsClientHttpRequestFactory();

		factory.setConnectTimeout(Duration.ofSeconds(10));
		factory.setConnectionRequestTimeout(Duration.ofSeconds(10));

		// XML 파싱을 위한 XmlMapper 설정
		XmlMapper xmlMapper = XmlMapper.builder()
			.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false)
			.build();

		MappingJackson2XmlHttpMessageConverter xmlConverter = new MappingJackson2XmlHttpMessageConverter(xmlMapper);

		return RestClient.builder()
			.requestFactory(factory)
			.messageConverters(converters -> {
				converters.add(0, xmlConverter); // XML 컨버터를 첫 번째로 추가
			})
			.build();
	}
}
