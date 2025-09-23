package com.example.tium.common.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.minio.BucketExistsArgs;
import io.minio.MakeBucketArgs;
import io.minio.MinioClient;
import lombok.Getter;
import lombok.extern.slf4j.Slf4j;

@Configuration
@Getter
@Slf4j
public class MinioConfig {

	@Value("${minio.endpoint}")
	private String url;

	@Value("${minio.access-key}")
	private String accessKey;

	@Value("${minio.secret-key}")
	private String accessSecret;

	@Value("${minio.bucket-name}")
	private String bucket;

	@Bean
	@ConditionalOnProperty(name = "minio.enabled", havingValue = "true", matchIfMissing = false)
	public MinioClient minioClient() {
		try {
			log.info("MinIO 클라이언트 초기화 시작 - endpoint: {}, bucket: {}", url, bucket);

			MinioClient minioClient = MinioClient.builder()
				.endpoint(url)
				.credentials(accessKey, accessSecret)
				.build();

			// 연결 테스트
			boolean found = minioClient.bucketExists(BucketExistsArgs.builder()
				.bucket(bucket)
				.build());

			if (!found) {
				minioClient.makeBucket(MakeBucketArgs.builder()
					.bucket(bucket)
					.build());
				log.info("MinIO 버킷 '{}' 생성 완료", bucket);
			} else {
				log.info("MinIO 버킷 '{}' 이미 존재함", bucket);
			}

			log.info("MinIO 클라이언트 초기화 성공");
			return minioClient;

		} catch (Exception e) {
			log.error("MinIO 클라이언트 초기화 실패: {}", e.getMessage(), e);
			throw new RuntimeException("MinIO 연결 실패", e);
		}
	}
}
