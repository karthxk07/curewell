package com.github.karthxk07.curewell.service.impl;

import com.github.karthxk07.curewell.entity.Specialization;
import com.github.karthxk07.curewell.repository.SpecializationRepository;
import com.github.karthxk07.curewell.service.SpecializationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SpecializationServiceImpl implements SpecializationService {

    @Autowired
    private SpecializationRepository specializationRepository;

    @Override
    public List<Specialization> getAllSpecializations() {
        return specializationRepository.findAll();
    }

    @Override
    public Specialization addSpecialization(Specialization specialization) {
        return specializationRepository.save(specialization);
    }
}
