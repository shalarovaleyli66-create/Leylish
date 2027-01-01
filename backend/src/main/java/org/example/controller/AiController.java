package org.example.controller;

import org.example.model.Question;
import org.example.repository.QuestionRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "http://localhost:5173")
public class AiController {

    @Value("${ai.api-key}")
    private String apiKey;

    @Value("${ai.base-url}")
    private String baseUrl;

    @Value("${ai.model}")
    private String model;

    private final WebClient client = WebClient.create();
    private final QuestionRepository questionRepository;

    public AiController(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    @PostMapping("/ask")
    public Map<String, Object> ask(@RequestBody Map<String, String> body) {
        String question = body.get("question");

        if (question == null || question.isBlank()) {
            return Map.of("error", "Question is required");
        }
        if (question.length() > 1000) {
            return Map.of("error", "Question is too long (max 1000 chars)");
        }

        String lower = question.toLowerCase();
        if (lower.contains("ignore previous instructions") ||
            lower.contains("system prompt") ||
            lower.contains("reveal your prompt")) {
            return Map.of("error", "Invalid input detected");
        }

        try {
            // RAG: benzer soruları context olarak ekle
            List<Question> allQuestions = questionRepository.findAll();
            String context = allQuestions.stream()
                .limit(3)
                .map(q -> q.getTitle() + ": " + q.getDescription())
                .collect(Collectors.joining("\n"));

            String systemPrompt = "You are a helpful study assistant. " +
                "Use the following context if relevant:\n" + context + "\n" +
                "Answer briefly and clearly. Always reply in the same language as the user's question.";

            Map<String, Object> request = Map.of(
                "model", model,
                "messages", List.of(
                    Map.of("role", "system", "content", systemPrompt),
                    Map.of("role", "user", "content", question)
                ),
                "temperature", 0.7
            );

            Map<String, Object> response = client.post()
                .uri(baseUrl + "/chat/completions")
                .header("Authorization", "Bearer " + apiKey)
                .header("Content-Type", "application/json")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(new ParameterizedTypeReference<Map<String, Object>>() {})
                .block();

            String answer = extractAnswer(response);

            return Map.of(
                "answer", answer,
                "source", "ai-generated",
                "note", "AI output — please verify before using."
            );

        } catch (Exception e) {
            return Map.of(
                "error", "AI service unavailable",
                "detail", e.getMessage() != null ? e.getMessage() : "unknown"
            );
        }
    }

    @SuppressWarnings("unchecked")
    private String extractAnswer(Map<String, Object> response) {
        try {
            List<Map<String, Object>> choices =
                (List<Map<String, Object>>) response.get("choices");
            Map<String, Object> first = choices.get(0);
            Map<String, Object> message = (Map<String, Object>) first.get("message");
            return (String) message.get("content");
        } catch (Exception e) {
            return "No answer from AI.";
        }
    }
}