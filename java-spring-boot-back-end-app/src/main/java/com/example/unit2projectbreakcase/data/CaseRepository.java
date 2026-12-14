package com.example.unit2projectbreakcase.data;

import com.example.unit2projectbreakcase.model.Case;
import org.springframework.data.repository.CrudRepository;

public interface CaseRepository extends CrudRepository<Case, Integer> {
}