package com.example.tium.common.security;

import java.util.Date;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
public class JwtTokenProvider {

	private final SecretKey secretKey;
	private final long accessTokenExpire;
	private final long refreshTokenExpire;
	private final RedisTemplate<String, Object> redisTemplate;

	public JwtTokenProvider(
		@Value("${jwt.secret:mySecretKeyForJwtTokenGenerationThatShouldBeAtLeast32Characters}") String secret,
		@Value("${jwt.access-token-expire}") long accessTokenExpire,
		@Value("${jwt.refresh-token-expire}") long refreshTokenExpire,
		RedisTemplate<String, Object> redisTemplate) {
		this.secretKey = Keys.hmacShaKeyFor(secret.getBytes());
		this.accessTokenExpire = accessTokenExpire;
		this.refreshTokenExpire = refreshTokenExpire;
		this.redisTemplate = redisTemplate;
	}

	public String createAccessToken(String userId, String role) {
		Date now = new Date();
		Date expiry = new Date(now.getTime() + accessTokenExpire);

		return Jwts.builder()
			.subject(userId)
			.claim("role", role)
			.issuedAt(now)
			.expiration(expiry)
			.signWith(secretKey)
			.compact();
	}

	public String createRefreshToken(String userId) {
		String tokenId = UUID.randomUUID().toString();
		Date now = new Date();
		Date expiry = new Date(now.getTime() + refreshTokenExpire);

		String refreshToken = Jwts.builder()
			.subject(userId)
			.id(tokenId)
			.issuedAt(now)
			.expiration(expiry)
			.signWith(secretKey)
			.compact();

		// Redis에 저장 (key: refresh_token:userId, value: tokenId)
		String redisKey = "refresh_token:" + userId;
		redisTemplate.opsForValue().set(redisKey, tokenId, refreshTokenExpire, TimeUnit.MILLISECONDS);

		return refreshToken;
	}

	public String getUserId(String token) {
		return getClaims(token).getSubject();
	}

	public String getRole(String token) {
		return getClaims(token).get("role", String.class);
	}

	public boolean validateToken(String token) {
		try {
			getClaims(token);
			return true;
		} catch (JwtException | IllegalArgumentException ex) {
			log.debug("Invalid JWT token: {}", ex.getMessage());
			return false;
		}
	}

	public boolean validateRefreshToken(String refreshToken) {
		try {
			Claims claims = getClaims(refreshToken);
			String userId = claims.getSubject();
			String tokenId = claims.getId();

			// Redis에서 저장된 토큰 ID 확인
			String redisKey = "refresh_token:" + userId;
			String storedTokenId = (String)redisTemplate.opsForValue().get(redisKey);

			return tokenId.equals(storedTokenId);
		} catch (JwtException | IllegalArgumentException ex) {
			log.debug("Invalid refresh token: {}", ex.getMessage());
			return false;
		}
	}

	public void invalidateRefreshToken(String userId) {
		String redisKey = "refresh_token:" + userId;
		redisTemplate.delete(redisKey);
	}

	public void addToBlacklist(String token) {
		try {
			Claims claims = getClaims(token);
			Date expiration = claims.getExpiration();
			long timeToLive = expiration.getTime() - System.currentTimeMillis();

			if (timeToLive > 0) {
				String blacklistKey = "blacklist:" + token;
				redisTemplate.opsForValue().set(blacklistKey, "logout", timeToLive, TimeUnit.MILLISECONDS);
			}
		} catch (JwtException ex) {
			log.warn("Failed to add token to blacklist: {}", ex.getMessage());
		}
	}

	public boolean isBlacklisted(String token) {
		String blacklistKey = "blacklist:" + token;
		return redisTemplate.hasKey(blacklistKey);
	}

	private Claims getClaims(String token) {
		return Jwts.parser()
			.verifyWith(secretKey)
			.build()
			.parseSignedClaims(token)
			.getPayload();
	}
}
