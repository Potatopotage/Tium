package com.example.tium.common.util;

import java.io.InputStream;
import java.net.URLDecoder;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import com.example.tium.common.exception.BusinessException;
import com.example.tium.common.exception.CommonErrorCode;

import io.minio.GetPresignedObjectUrlArgs;
import io.minio.MinioClient;
import io.minio.PutObjectArgs;
import io.minio.RemoveObjectArgs;
import io.minio.http.Method;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Component
@ConditionalOnBean(MinioClient.class)
@RequiredArgsConstructor
@Slf4j
public class MinioImageUtil {

	private static final List<String> ALLOWED_EXTENSIONS = Arrays.asList("jpg", "jpeg", "png", "gif", "bmp", "webp");
	private static final long MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

	private final MinioClient minioClient;

	@Value("${minio.endpoint}")
	private String internalEndpoint;
	@Value("${minio.public-endpoint}")
	private String publicEndpoint;

	@Value("${minio.bucket-name}")
	private String bucketName;

	public String uploadImage(MultipartFile file) {
		validateImageFile(file);

		try {
			String fileName = generateUniqueFileName(file.getOriginalFilename());
			uploadToMinio(file, fileName);
			return generateImageUrl(fileName);
		} catch (Exception e) {
			log.error("이미지 업로드 실패: {}", e.getMessage(), e);
			throw new BusinessException(CommonErrorCode.IMAGE_UPLOAD_FAILED, "이미지 업로드에 실패했습니다: " + e.getMessage(), e);
		}
	}

	public void deleteImageByUrl(String imageUrl) {
		try {
			String fileName = extractFileNameFromUrl(imageUrl);
			deleteImage(fileName);
			log.info("이미지 삭제 완료: {}", fileName);
		} catch (Exception e) {
			log.error("이미지 삭제 실패: {}", e.getMessage(), e);
			throw new BusinessException(CommonErrorCode.IMAGE_DELETE_FAILED, "이미지 삭제에 실패했습니다: " + e.getMessage(), e);
		}
	}

	private void validateImageFile(MultipartFile file) {
		if (file == null || file.isEmpty()) {
			throw new BusinessException(CommonErrorCode.FILE_EMPTY_OR_NULL);
		}

		if (file.getSize() > MAX_FILE_SIZE) {
			throw new BusinessException(CommonErrorCode.FILE_SIZE_EXCEEDED);
		}

		String fileName = file.getOriginalFilename();
		if (fileName == null || fileName.trim().isEmpty()) {
			throw new BusinessException(CommonErrorCode.INVALID_FILE_NAME);
		}

		String extension = getFileExtension(fileName).toLowerCase();
		if (!ALLOWED_EXTENSIONS.contains(extension)) {
			String message = "지원하지 않는 파일 형식입니다. 허용된 형식: " + ALLOWED_EXTENSIONS;
			throw new BusinessException(CommonErrorCode.UNSUPPORTED_IMAGE_TYPE, message);
		}

		String contentType = file.getContentType();
		if (contentType == null || !contentType.startsWith("image/")) {
			throw new BusinessException(CommonErrorCode.UNSUPPORTED_IMAGE_TYPE, "이미지 파일이 아닙니다.");
		}
	}

	private String generateUniqueFileName(String originalFileName) {
		String extension = getFileExtension(originalFileName);
		String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
		String uuid = UUID.randomUUID().toString().replace("-", "").substring(0, 8);
		return String.format("images/%s_%s.%s", timestamp, uuid, extension);
	}

	private String getFileExtension(String fileName) {
		int lastDotIndex = fileName.lastIndexOf('.');
		if (lastDotIndex == -1 || lastDotIndex == fileName.length() - 1) {
			throw new BusinessException(CommonErrorCode.INVALID_FILE_NAME, "파일 확장자가 없습니다.");
		}
		return fileName.substring(lastDotIndex + 1);
	}

	private void uploadToMinio(MultipartFile file, String fileName) throws Exception {
		try (InputStream inputStream = file.getInputStream()) {
			minioClient.putObject(PutObjectArgs.builder()
				.bucket(bucketName)
				.object(fileName)
				.stream(inputStream, file.getSize(), -1)
				.contentType(file.getContentType())
				.build());
		}
	}

	private String generateImageUrl(String fileName) {
		try {
			String encodedFileName = URLEncoder.encode(fileName, StandardCharsets.UTF_8)
				.replace("+", "%20");
			return String.format("%s/%s/%s", publicEndpoint, bucketName, encodedFileName);
		} catch (Exception e) {
			throw new BusinessException(CommonErrorCode.IMAGE_UPLOAD_FAILED, "URL 생성에 실패했습니다.", e);
		}
	}

	private String extractFileNameFromUrl(String imageUrl) {
		try {
			String baseUrl = String.format("%s/%s/", publicEndpoint, bucketName);
			if (!imageUrl.startsWith(baseUrl)) {
				throw new BusinessException(CommonErrorCode.INVALID_MINIO_URL);
			}
			return URLDecoder.decode(imageUrl.substring(baseUrl.length()), StandardCharsets.UTF_8);
		} catch (Exception e) {
			throw new BusinessException(CommonErrorCode.INVALID_MINIO_URL, "URL에서 파일명 추출에 실패했습니다: " + e.getMessage(),
				e);
		}
	}

	private void deleteImage(String fileName) throws Exception {
		minioClient.removeObject(RemoveObjectArgs.builder()
			.bucket(bucketName)
			.object(fileName)
			.build());
	}

	public String generatePresignedUrl(String imageUrl, int expiryHours) {
		if (imageUrl == null || imageUrl.trim().isEmpty()) {
			return null;
		}

		try {
			String fileName = extractFileNameFromUrl(imageUrl);

			String presignedUrl = minioClient.getPresignedObjectUrl(
				GetPresignedObjectUrlArgs.builder()
					.method(Method.GET)
					.bucket(bucketName)
					.object(fileName)
					.expiry(expiryHours, TimeUnit.HOURS)
					.build());

			return presignedUrl.replace(internalEndpoint, publicEndpoint);

		} catch (BusinessException e) {
			throw e;
		} catch (Exception e) {
			log.error("Presigned URL 생성 실패: {}", e.getMessage(), e);
			throw new BusinessException(CommonErrorCode.IMAGE_UPLOAD_FAILED,
				"Presigned URL 생성에 실패했습니다: " + e.getMessage(), e);
		}
	}
}
