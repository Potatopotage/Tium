package com.example.tium.common.aspect;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

import lombok.extern.slf4j.Slf4j;

@Aspect
@Component
@Slf4j
public class LoggingAspect {

	@Around("execution(* com.example.tium.*.controller.*.*(..))")
	public Object logApiRequest(ProceedingJoinPoint joinPoint) throws Throwable {
		long startTime = System.currentTimeMillis();
		String methodName = joinPoint.getSignature().getName();
		String className = joinPoint.getTarget().getClass().getSimpleName();

		// HTTP 요청 정보 추출
		String httpMethod = extractHttpMethod(joinPoint);
		String endpoint = extractEndpoint(className, methodName);

		log.info("API Request: {} {} started", httpMethod, endpoint);

		try {
			Object result = joinPoint.proceed();
			long executionTime = System.currentTimeMillis() - startTime;

			log.info("API Response: {} {} completed in {}ms",
				httpMethod, endpoint, executionTime);

			return result;
		} catch (Exception e) {
			long executionTime = System.currentTimeMillis() - startTime;
			log.error("API Error: {} {} failed after {}ms - {}",
				httpMethod, endpoint, executionTime, e.getMessage());
			throw e;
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

	@Around("execution(* com.example.tium.*.service.*.*(..))")
	public Object logService(ProceedingJoinPoint joinPoint) throws Throwable {
		long startTime = System.currentTimeMillis();
		String methodName = joinPoint.getSignature().getName();
		String className = joinPoint.getTarget().getClass().getSimpleName();

		log.debug("Service Start: {}.{}", className, methodName);

		try {
			Object result = joinPoint.proceed();
			long executionTime = System.currentTimeMillis() - startTime;

			log.debug("Service End: {}.{} executed in {}ms",
				className, methodName, executionTime);

			return result;
		} catch (Exception e) {
			long executionTime = System.currentTimeMillis() - startTime;
			log.error("Service Error: {}.{} failed after {}ms - {}",
				className, methodName, executionTime, e.getMessage(), e);
			throw e;
		}
	}
}
