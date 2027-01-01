# Experiment 1: Setting Up a Basic Web Project (Spring Boot / MySQL CRUD)

## Objective
Use Maven to create a Spring Boot web project, configure a MySQL data source, and complete CRUD operations for the User table.

## Environment
- JDK 25
- Maven 3.10.2
- Spring Boot 4.0.0
- MySQL 8.0
- IntelliJ IDEA / VS Code

## Steps

### 1. Create the project
- Spring Boot project with dependencies:
  - spring-boot-starter-web
  - spring-boot-starter-data-jpa
  - mysql-connector-j

### 2. Configure data source (application.yml)
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/study_buddy?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=Asia/Shanghai
    username: root
    password: Leyli@2006
    driver-class-name: com.mysql.cj.jdbc.Driver
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
server:
  port: 8080