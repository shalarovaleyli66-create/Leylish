package org.example.controller;

import org.example.model.Question;
import org.example.repository.QuestionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/questions")
@CrossOrigin(origins = "http://localhost:5173")
public class QuestionController {

    private final QuestionRepository repo;

    public QuestionController(QuestionRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Question> list() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Question get(@PathVariable Long id) {
        return repo.findById(id).orElse(null);
    }

    @PostMapping
    public Question create(@RequestBody Question q) {
        return repo.save(q);
    }

    @PutMapping("/{id}")
    public Question update(@PathVariable Long id, @RequestBody Question q) {
        q.setId(id);
        return repo.save(q);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}
