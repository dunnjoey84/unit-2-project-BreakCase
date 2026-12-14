package com.example.unit2projectbreakcase.controller;

import com.example.unit2projectbreakcase.data.CaseRepository;
import com.example.unit2projectbreakcase.model.Case;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cases")
@CrossOrigin(origins = "http://localhost:5173")
public class CaseController {

    private final CaseRepository caseRepository;

    public CaseController(CaseRepository caseRepository) {
        this.caseRepository = caseRepository;
    }

    @GetMapping
    public Iterable<Case> getAllCases() {
        return caseRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Case> getCaseById(@PathVariable Integer id) {
        return caseRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Case addCase(@Valid @RequestBody Case newCase) {
        return caseRepository.save(newCase);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Case> updateCase(
            @PathVariable Integer id,
            @Valid @RequestBody Case updatedCase) {

        if (!caseRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        updatedCase.setId(id);
        Case savedCase = caseRepository.save(updatedCase);

        return ResponseEntity.ok(savedCase);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCase(@PathVariable Integer id) {
        if (!caseRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        caseRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}