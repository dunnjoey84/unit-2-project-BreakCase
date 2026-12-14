package com.example.unit2projectbreakcase.data;

import com.example.unit2projectbreakcase.model.Suspect;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface SuspectRepository
        extends CrudRepository<Suspect, Integer> {

    List<Suspect> findByCaseItemId(Integer caseId);
}