package com.github.karthxk07.curewell.entity;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "specializations")
@Entity
public class Specialization {

  @Id
  @Size(min = 3, max = 3, message = "Specialization code has to be a three letter acronym")
  @Column(name = "specialization_code")
  private String specializationCode;

  @NotEmpty(message = "Specialization name cannot be empty")
  @Column(name = "specialization_name", nullable = false)
  private String specializationName;

  @OneToMany(mappedBy = "specialization", cascade = CascadeType.ALL)
  @JsonIgnore
  private List<DoctorSpecialization> doctorSpecializations;

}
