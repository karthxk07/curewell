package com.github.karthxk07.curewell.service;

import com.github.karthxk07.curewell.entity.Doctor;
import com.github.karthxk07.curewell.entity.DoctorSpecialization;
import java.time.LocalDate;
import java.util.List;

public interface DoctorService {
    Doctor addDoctor(Doctor doctor);

    List<Doctor> getAllDoctors();

    Doctor updateDoctorDetails(Doctor doctor);

    void deleteDoctor(int doctorId);
    
    List<Doctor> getDoctorsBySpecializationCode(String specializationCode);
    
    DoctorSpecialization addSpecializationToDoctor(int doctorId, String specializationCode, LocalDate specializationDate);

    void removeSpecializationFromDoctor(int doctorId, String specializationCode);
}
