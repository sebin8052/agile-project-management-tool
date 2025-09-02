package com.agileforge;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = "com.agileforge")
public class AgileforgeBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(AgileforgeBackendApplication.class, args);
	}

}
