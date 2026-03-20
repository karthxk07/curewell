package com.github.karthxk07.curewell.service.impl;

import com.github.karthxk07.curewell.entity.Doctor;
import com.github.karthxk07.curewell.entity.Surgery;
import com.github.karthxk07.curewell.entity.Specialization;
import com.github.karthxk07.curewell.repository.DoctorRepository;
import com.github.karthxk07.curewell.repository.SurgeryRepository;
import com.github.karthxk07.curewell.repository.SpecializationRepository;
import com.github.karthxk07.curewell.service.SurgeryService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class SurgeryServiceImpl implements SurgeryService {

    @Autowired
    private SurgeryRepository surgeryRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Autowired
    private SpecializationRepository specializationRepository;

    @Override
    public List<Surgery> getAllSurgeryTypeForToday() {
        // Get today's date
        LocalDate today = LocalDate.now();
        return surgeryRepository.findBySurgeryDate(today);
    }




    @Override
    public List<Surgery> getAllSurgery() {
        return surgeryRepository.findAll();
    }

    @Override
    public Surgery addSurgery(int doctorId, String specializationCode, LocalDate surgeryDate, BigDecimal startTime, BigDecimal endTime) {
        Doctor doctor = doctorRepository.findById(doctorId)
            .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
        
        Specialization specialization = specializationRepository.findById(specializationCode)
            .orElseThrow(() -> new RuntimeException("Specialization not found with code: " + specializationCode));
        
        Surgery surgery = new Surgery();
        surgery.setDoctor(doctor);
        surgery.setSurgeryCategory(specialization);
        surgery.setSurgeryDate(surgeryDate);
        surgery.setStartTime(startTime);
        surgery.setEndTime(endTime);
        
        return surgeryRepository.save(surgery);
    }

    @Override
    public Surgery updateSurgery(Surgery surgery) {
        // Check if the surgery exists
        Surgery existingSurgery = surgeryRepository.findById(surgery.getId())
            .orElseThrow(() -> new RuntimeException("Surgery not found with id: " + surgery.getId()));
        
        // Update the fields of the existing surgery
        existingSurgery.setDoctor(surgery.getDoctor());
        existingSurgery.setSurgeryCategory(surgery.getSurgeryCategory());
        existingSurgery.setSurgeryDate(surgery.getSurgeryDate());
        existingSurgery.setStartTime(surgery.getStartTime());
        existingSurgery.setEndTime(surgery.getEndTime());
        
        return surgeryRepository.save(existingSurgery);
    }
}
