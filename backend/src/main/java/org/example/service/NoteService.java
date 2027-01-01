package org.example.service;

import org.example.model.Note;
import org.example.repository.NoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class NoteService {

    private final NoteRepository noteRepository;

    // Constructor injection
    @Autowired
    public NoteService(NoteRepository noteRepository) {
        this.noteRepository = noteRepository;
    }

    // Save a new note or update an existing one
    public Note saveNote(Note note) {
        return noteRepository.save(note);
    }

    // Retrieve all notes
    public List<Note> getAllNotes() {
        return noteRepository.findAll();
    }

    // Retrieve a single note by ID
    public Optional<Note> getNoteById(Long id) {
        return noteRepository.findById(id);
    }

    // Delete a note by ID
    public void deleteNote(Long id) {
        noteRepository.deleteById(id);
    }
}