package com.github.karthxk07.curewell.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class SurgeryRequest {
    
    private int doctorId;
    
    private String specializationCode;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate surgeryDate;
    
    private BigDecimal startTime;
    
    private BigDecimal endTime;
}
