package com.github.karthxk07.curewell.entity;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "surgeries")
@Entity
public class Surgery {

  @Id
  @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "surgery_seq")
  @SequenceGenerator(name = "surgery_seq", initialValue = 5000)
  private int id;

  @ManyToOne
  @JoinColumn(name = "doctor_id")
  private Doctor doctor;


  @JsonFormat(pattern = "yyyy-MM-dd")
  @Column(name = "surgery_date", nullable = false)
  private LocalDate surgeryDate;

  @Column(name = "start_time", nullable = false, precision = 4, scale = 2)
  private BigDecimal startTime;

  @Column(name = "end_time", nullable = false, precision = 4, scale = 2)
  private BigDecimal endTime;

  @ManyToOne
  @JoinColumn(name = "specialization_code")
  private Specialization surgeryCategory;

}
