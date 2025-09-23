package com.example.tium.common.util;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class HttpUtil {
	private final RestClient restClient;

	@Autowired
	HttpUtil(@Qualifier("restClientRag") RestClient restClient) {
		this.restClient = restClient;
	}

	public <T> T post(String url, Object body, Class<T> responseType) {
		return restClient.post()
			.uri(url)
			.contentType(MediaType.APPLICATION_JSON)
			.body(body)
			.retrieve()
			.body(responseType);
	}

}
