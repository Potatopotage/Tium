package com.example.tium.common.aspect;

import java.util.Arrays;
import java.util.stream.Collectors;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;

@Aspect
@Component
@Slf4j
public class LoggingAspect {

	private static final int MAX_STACKTRACE_LINES = 10;
	private static final String APPLICATION_PACKAGE = "com.example.tium";

	@Around("execution(* com.example.tium.*.controller.*.*(..))")
	public Object logApiRequest(ProceedingJoinPoint joinPoint) throws Throwable {
		long startTime = System.currentTimeMillis();
		String methodName = joinPoint.getSignature().getName();
		String className = joinPoint.getTarget().getClass().getSimpleName();

		// HTTP 요청 정보 추출
		String httpMethod = extractHttpMethod(joinPoint);
		String endpoint = extractEndpoint(className, methodName);
		String requestInfo = extractRequestInfo();

		log.info("API Request: {} {} {} started", httpMethod, endpoint, requestInfo);

		try {
			Object result = joinPoint.proceed();
			long executionTime = System.currentTimeMillis() - startTime;

			log.info("API Response: {} {} completed in {}ms", httpMethod, endpoint, executionTime);

			return result;
		} catch (Exception exception) {
			long executionTime = System.currentTimeMillis() - startTime;
			String limitedStackTrace = getLimitedStackTrace(exception);

			log.error("API Error: {} {} failed after {}ms - {}: {}\nStackTrace:\n{}", httpMethod, endpoint,
				executionTime, exception.getClass().getSimpleName(), exception.getMessage(), limitedStackTrace);

			throw exception;
		}
	}

	private String extractHttpMethod(ProceedingJoinPoint joinPoint) {
		// 실제 HTTP 메소드 추출 로직 (간단 버전)
		String methodName = joinPoint.getSignature().getName();
		if (methodName.contains("create") || methodName.contains("signup") || methodName.contains("signin")) {
			return "POST";
		} else if (methodName.contains("update") || methodName.contains("modify")) {
			return "PUT";
		} else if (methodName.contains("delete")) {
			return "DELETE";
		}
		return "GET";
	}

	private String extractEndpoint(String className, String methodName) {
		// 클래스명에서 도메인 추출
		String domain = className.replace("Controller", "").toLowerCase();
		return "/api/" + domain + "/" + methodName;
	}

	private String extractRequestInfo() {
		try {
			ServletRequestAttributes attributes = (ServletRequestAttributes)RequestContextHolder.getRequestAttributes();
			if (attributes != null) {
				HttpServletRequest request = attributes.getRequest();
				String clientIp = getClientIP(request);
				String userAgent = request.getHeader("User-Agent");
				String queryString = request.getQueryString();

				StringBuilder info = new StringBuilder();
				info.append("[IP: ").append(clientIp).append("]");

				if (queryString != null && !queryString.isEmpty()) {
					info.append(" [Query: ").append(queryString).append("]");
				}

				if (userAgent != null && userAgent.length() > 50) {
					info.append(" [UA: ").append(userAgent, 0, 50).append("...]");
				} else if (userAgent != null) {
					info.append(" [UA: ").append(userAgent).append("]");
				}

				return info.toString();
			}
		} catch (Exception exception) {
			log.debug("Failed to extract request info", exception);
		}
		return "";
	}

	private String getClientIP(HttpServletRequest request) {
		String xForwardedFor = request.getHeader("X-Forwarded-For");
		if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
			return xForwardedFor.split(",")[0].trim();
		}

		String xRealIP = request.getHeader("X-Real-IP");
		if (xRealIP != null && !xRealIP.isEmpty()) {
			return xRealIP;
		}

		return request.getRemoteAddr();
	}

	private String getLimitedStackTrace(Exception exception) {
		return Arrays.stream(exception.getStackTrace())
			.filter(stackTraceElement -> stackTraceElement.getClassName().startsWith(APPLICATION_PACKAGE))
			.limit(MAX_STACKTRACE_LINES)
			.map(stackTraceElement -> "at"
									  + stackTraceElement.getClassName() + "."
									  + stackTraceElement.getMethodName() + "("
									  + stackTraceElement.getFileName() + ":"
									  + stackTraceElement.getLineNumber() + ")")
			.collect(Collectors.joining("\n"));
	}

	@Around("execution(* com.example.tium.*.service.*.*(..))")
	public Object logService(ProceedingJoinPoint joinPoint) throws Throwable {
		long startTime = System.currentTimeMillis();
		String methodName = joinPoint.getSignature().getName();
		String className = joinPoint.getTarget().getClass().getSimpleName();

		log.debug("Service Start: {}.{}", className, methodName);

		try {
			Object result = joinPoint.proceed();
			long executionTime = System.currentTimeMillis() - startTime;

			log.debug("Service End: {}.{} executed in {}ms", className, methodName, executionTime);

			return result;
		} catch (Exception exception) {
			long executionTime = System.currentTimeMillis() - startTime;

			// Service에서는 간단한 오류 정보만 디버그 레벨로 출력
			log.debug("Service Error: {}.{} failed after {}ms - {}", className, methodName, executionTime,
				exception.getMessage());

			throw exception;
		}
	}
}
