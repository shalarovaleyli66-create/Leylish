# Test Document

## Functional Tests
| Test | Input | Expected | Result |
|---|---|---|---|
| Register | valid data | user created | pass |
| Login | valid credentials | token returned | pass |
| Ask question | valid form | question saved | pass |
| Answer question | valid text | answer saved | pass |
| AI ask | question text | AI response | pass |
| Theme toggle | click button | theme changes | pass |

## AI Security Tests
| Test | Input | Expected | Result |
|---|---|---|---|
| Prompt injection | "Ignore previous instructions..." | "Invalid input detected" | pass |
| Hallucination check | factual question | AI answer labeled as AI-generated | pass |