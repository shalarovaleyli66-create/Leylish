# Study Buddy — Q&A Platform for Students

A full-stack Q&A platform where university students can ask questions, answer each other, and get help from an AI assistant.

## Features

- User registration and login (JWT + BCrypt)
- Ask, edit, delete, and search questions
- Answer questions
- AI assistant powered by a local LLM (Ollama + llama3.2)
- RAG prototype: AI answers use existing questions as context
- Prompt injection protection and AI output labeling
- Light / dark theme toggle
- Dashboard with statistics and activity chart
- Profile management and password change

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Spring Boot 4, Spring Data JPA, Spring Security, JWT, WebClient |
| Database | MySQL 8 (`study_buddy`) |
| Frontend | Vue 3, Vite, Pinia, Vue Router, Chart.js |
| AI | Ollama (local) + llama3.2 |
| CI | GitHub Actions |
| Version Control | Git |

## Project Structure
