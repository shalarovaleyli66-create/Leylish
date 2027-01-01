### 2. `docs/experiments/experiment-4.md` içeriği

```markdown
# Experiment 4: Authentication, Authorization, and AI Security

## Objective
Implement login and role-based access control, issue JWTs, and build security awareness including AI prompt injection protection.

## Steps

### 1. Dependencies
- spring-boot-starter-security
- jjwt-api / jjwt-impl / jjwt-jackson (0.12.6)

### 2. Password encryption
`UserService.register` uses `BCryptPasswordEncoder`:
```java
user.setPassword(passwordEncoder.encode(user.getPassword()));