package org.example;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * The main entry point for the Spring Boot application.
 * 
 * This class is placed in the root package (org.example) so that 
 * the @SpringBootApplication annotation can automatically scan 
 * all sub-packages (model, repository, service, util, etc.).
 */
@SpringBootApplication
public class BackendApplication {

    /**
     * The main method that bootstraps and runs the Spring Boot application.
     *
     * @param args Command-line arguments passed during startup.
     */
    public static void main(String[] args) {
        SpringApplication.run(BackendApplication.class, args);
        System.out.println("🚀 Backend Application started successfully!");
    }
}
