package com.github.karthxk07.curewell.repository;

import com.github.karthxk07.curewell.entity.Surgery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface SurgeryRepository extends JpaRepository<Surgery, Integer> {
    List<Surgery> findBySurgeryDate(LocalDate surgeryDate);
}
