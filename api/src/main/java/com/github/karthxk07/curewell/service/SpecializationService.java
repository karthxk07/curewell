package com.github.karthxk07.curewell.service;

import com.github.karthxk07.curewell.entity.Specialization;
import java.util.List;

public interface SpecializationService {
    List<Specialization> getAllSpecializations();

    Specialization addSpecialization(Specialization specialization);
}
