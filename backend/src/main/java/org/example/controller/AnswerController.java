package org.example.controller;

import org.example.model.Answer;
import org.example.repository.AnswerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions/{questionId}/answers")
@CrossOrigin(origins = "http://localhost:5173")
public class AnswerController {

    private final AnswerRepository repo;

    public AnswerController(AnswerRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Answer> list(@PathVariable Long questionId) {
        return repo.findByQuestionId(questionId);
    }

    @PostMapping
    public Answer create(@PathVariable Long questionId, @RequestBody Answer a) {
        a.setQuestionId(questionId);
        return repo.save(a);
    }
}