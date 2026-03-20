package com.github.karthxk07.curewell.repository;

import com.github.karthxk07.curewell.entity.DoctorSpecialization;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DoctorSpecializationRepository extends JpaRepository<DoctorSpecialization, Integer> {
    java.util.Optional<DoctorSpecialization> findByDoctorDoctorIdAndSpecializationSpecializationCode(int doctorId, String specializationCode);
}
