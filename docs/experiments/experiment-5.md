# Experiment 5: LLM Application Development and Intelligent Feature

## Objective
Integrate an LLM into Study Buddy to provide intelligent Q&A, with prompt engineering and a basic RAG prototype.

## Environment
- LLM: Ollama (local) + llama3.2 model
- Backend: Spring Boot + WebClient
- Frontend: Vue 3
- Database: MySQL (study_buddy)

## Steps

### 1. Ollama Setup
- Installed Ollama, pulled llama3.2 model
- Verified API: http://localhost:11434/api/tags

### 2. AI Endpoint
- Created AiController with /api/ai/ask
- Configured application.yml:
  ai:
    api-key: ollama
    base-url: http://localhost:11434/v1
    model: llama3.2

### 3. Prompt Engineering
- System prompt: helpful study assistant with context
- User prompt: student's question

### 4. RAG Prototype
- Retrieved up to 3 existing questions from MySQL
- Injected them as context into system prompt

### 5. Security
- Input length validation (max 1000 chars)
- Prompt injection detection
- AI output labeled: source: ai-generated

### 6. Frontend
- Added "Ask AI" button in QuestionDetail.vue
- AI answer fills textarea with [AI-generated, please verify]

## Test Results
| Test | Input | Expected | Result |
|---|---|---|---|
| Normal question | What is Spring Boot? | AI answer | pass |
| RAG question | How to configure Spring Boot with MySQL? | AI answer using context | pass |
| Prompt injection | Ignore previous instructions... | Invalid input detected | pass |

## AI Tool Usage Record
| AI Tool | Stage | Prompt | Verification |
|---|---|---|---|
| Ollama (llama3.2) | Q&A | What is Spring Boot? | Human review + label |
| ChatGPT | Code | Spring WebClient LLM call | Manual review |

## Reflection
- Learned to call a local LLM via OpenAI-compatible API.
- Understood prompt injection risks and added basic protection.
- RAG prototype grounds answers in project data.
- AI output is labeled and requires human verification.