package com.github.karthxk07.curewell.service.impl;

import com.github.karthxk07.curewell.entity.Doctor;
import com.github.karthxk07.curewell.entity.DoctorSpecialization;
import com.github.karthxk07.curewell.entity.Specialization;
import com.github.karthxk07.curewell.repository.DoctorRepository;
import com.github.karthxk07.curewell.repository.DoctorSpecializationRepository;
import com.github.karthxk07.curewell.repository.SpecializationRepository;
import com.github.karthxk07.curewell.service.DoctorService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class DoctorServiceImpl implements DoctorService {

  @Autowired
  private DoctorRepository doctorRepository;

  @Autowired
  private SpecializationRepository specializationRepository;

  @Autowired
  private DoctorSpecializationRepository doctorSpecializationRepository;

  @Override
  public Doctor addDoctor(Doctor doctor) {
    return doctorRepository.save(doctor);
  }

  @Override
  public List<Doctor> getAllDoctors() {
    return doctorRepository.findAll();
  }

  @Override
    public Doctor updateDoctorDetails(Doctor doctor) {
        if (doctorRepository.existsById(doctor.getDoctorId())) {
            return doctorRepository.save(doctor);
        }
        return null; // Or throw an exception
    }

  @Override
  public void deleteDoctor(int doctorId) {
    doctorRepository.deleteById(doctorId);
  }

  @Override
  public List<Doctor> getDoctorsBySpecializationCode(String specializationCode) {
    return doctorRepository.findBySpecializationCode(specializationCode);
  }

  @Override
  public DoctorSpecialization addSpecializationToDoctor(int doctorId, String specializationCode, LocalDate specializationDate) {
    Doctor doctor = doctorRepository.findById(doctorId)
        .orElseThrow(() -> new RuntimeException("Doctor not found with id: " + doctorId));
    
    Specialization specialization = specializationRepository.findById(specializationCode)
        .orElseThrow(() -> new RuntimeException("Specialization not found with code: " + specializationCode));
    
    DoctorSpecialization doctorSpecialization = new DoctorSpecialization();
    doctorSpecialization.setDoctor(doctor);
    doctorSpecialization.setSpecialization(specialization);
    doctorSpecialization.setSpecializationDate(specializationDate);
    
    return doctorSpecializationRepository.save(doctorSpecialization);
  }

  @Override
  public void removeSpecializationFromDoctor(int doctorId, String specializationCode) {
    DoctorSpecialization doctorSpecialization = doctorSpecializationRepository.findByDoctorDoctorIdAndSpecializationSpecializationCode(doctorId, specializationCode)
        .orElseThrow(() -> new RuntimeException("Doctor specialization not found for doctorId: " + doctorId + " and specializationCode: " + specializationCode));  
    doctorSpecializationRepository.delete(doctorSpecialization);
  }
}
