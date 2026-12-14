package com.example.unit2projectbreakcase.controller;

import com.example.unit2projectbreakcase.data.CaseRepository;
import com.example.unit2projectbreakcase.data.SuspectRepository;
import com.example.unit2projectbreakcase.model.Case;
import com.example.unit2projectbreakcase.model.Suspect;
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

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class SuspectController {

    private final SuspectRepository suspectRepository;
    private final CaseRepository caseRepository;

    public SuspectController(
            SuspectRepository suspectRepository,
            CaseRepository caseRepository) {

        this.suspectRepository = suspectRepository;
        this.caseRepository = caseRepository;
    }

    @GetMapping("/cases/{caseId}/suspects")
    public ResponseEntity<List<Suspect>> getSuspectsByCase(
            @PathVariable Integer caseId) {

        if (!caseRepository.existsById(caseId)) {
            return ResponseEntity.notFound().build();
        }

        List<Suspect> suspects =
                suspectRepository.findByCaseItemId(caseId);

        return ResponseEntity.ok(suspects);
    }

    @PostMapping("/cases/{caseId}/suspects")
    public ResponseEntity<Suspect> addSuspect(
            @PathVariable Integer caseId,
            @Valid @RequestBody Suspect newSuspect) {

        Case caseItem = caseRepository
                .findById(caseId)
                .orElse(null);

        if (caseItem == null) {
            return ResponseEntity.notFound().build();
        }

        newSuspect.setId(null);
        newSuspect.setCaseItem(caseItem);

        Suspect savedSuspect =
                suspectRepository.save(newSuspect);

        return ResponseEntity.ok(savedSuspect);
    }

    @PutMapping("/suspects/{id}")
    public ResponseEntity<Suspect> updateSuspect(
            @PathVariable Integer id,
            @Valid @RequestBody Suspect updatedSuspect) {

        Suspect existingSuspect = suspectRepository
                .findById(id)
                .orElse(null);

        if (existingSuspect == null) {
            return ResponseEntity.notFound().build();
        }

        updatedSuspect.setId(id);
        updatedSuspect.setCaseItem(
                existingSuspect.getCaseItem()
        );

        Suspect savedSuspect =
                suspectRepository.save(updatedSuspect);

        return ResponseEntity.ok(savedSuspect);
    }

    @DeleteMapping("/suspects/{id}")
    public ResponseEntity<Void> deleteSuspect(
            @PathVariable Integer id) {

        if (!suspectRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        suspectRepository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}