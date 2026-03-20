package com.github.karthxk07.curewell.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DoctorSpecializationRequest {
    
    private String specializationCode;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate specializationDate;
}
