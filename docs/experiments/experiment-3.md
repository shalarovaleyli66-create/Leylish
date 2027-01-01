# Experiment 3: Git Collaborative Development and Continuous Integration

## Objective
Use branch management, Pull Requests, Code Review, and basic CI.

## Steps

### 1. Git setup
```powershell
cd D:\nexus-project
git init
git add .
git commit -m "chore: initial project structure"
git branch -M main
git checkout -b develop
git checkout -b feature/ai-assistant