
---

## `experiment-2.md` 

```markdown
# Experiment 2: Frontend-Backend Separation and RESTful APIs

## Objective
Expose RESTful JSON APIs from Spring Boot, call them from Vue 3, and resolve CORS issues.

## Environment
- Backend: Spring Boot (port 8080)
- Frontend: Vue 3 + Vite (port 5173)
- HTTP client: fetch / axios

## Steps

### 1. RESTful API
- `@RestController` endpoints under `/api/questions`, `/api/users`, `/api/auth`
- JSON request/response

### 2. CORS configuration
```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
            .allowedOrigins("http://localhost:5173")
            .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS");
    }
}