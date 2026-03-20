package com.github.karthxk07.curewell.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import lombok.Data;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "doctors")
public class Doctor {

  @Id
  @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "doctor_seq")
  @SequenceGenerator(name = "doctor_seq", initialValue = 1001)
  @Column(name = "doctor_id")
  private int doctorId;

  @NotEmpty(message = "Doctor name cannot be empty")
  @Size(min = 2, message = "Name must be atleast two characters")
  @Column(name = "doctor_name", nullable = false)
  private String doctorName;

  @OneToMany(mappedBy = "doctor", cascade = CascadeType.ALL)
  @JsonIgnore
  private List<DoctorSpecialization> doctorSpecializations;

  @OneToMany(mappedBy = "doctor", cascade = CascadeType.ALL)
  @JsonIgnore
  private List<Surgery> surgeries;

  
}
