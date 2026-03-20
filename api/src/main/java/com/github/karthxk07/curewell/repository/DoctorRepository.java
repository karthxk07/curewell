package com.github.karthxk07.curewell.repository;

import com.github.karthxk07.curewell.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Integer> {
    
    @Query("SELECT d FROM Doctor d JOIN d.doctorSpecializations ds JOIN ds.specialization s WHERE s.specializationCode = :specializationCode")
    List<Doctor> findBySpecializationCode(@Param("specializationCode") String specializationCode);
}
