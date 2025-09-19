package com.example.tium;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.EnableAspectJAutoProxy;

@SpringBootApplication
@EnableAspectJAutoProxy
public class TiumApplication {

	public static void main(String[] args) {
		SpringApplication.run(TiumApplication.class, args);
	}

}
