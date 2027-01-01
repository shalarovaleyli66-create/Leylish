# Design

## Architecture
Frontend (Vue) → REST API (Spring Boot) → MySQL

## ER Diagram (simplified)
User (id, name, email, password, role)
Question (id, title, subject, description, author_id, created_at)
Answer (id, question_id, text, author_id, created_at)

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET /api/questions
- POST /api/questions
- GET /api/questions/{id}
- PUT /api/questions/{id}
- DELETE /api/questions/{id}
- POST /api/questions/{id}/answers
- GET /api/questions/{id}/answers
- POST /api/ai/ask