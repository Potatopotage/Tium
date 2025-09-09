package com.example.tium;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
	"jwt.secret=mySecretKeyForJwtTokenGenerationThatShouldBeAtLeast32Characters",
	"jwt.accessTokenExpire=1800000",
	"jwt.refreshTokenExpire=1209600000"
})
class TiumApplicationTests {

	@Test
	void contextLoads() {
	}

}
