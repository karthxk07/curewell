package com.github.karthxk07.curewell.service;

import com.github.karthxk07.curewell.entity.Surgery;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public interface SurgeryService {
    List<Surgery> getAllSurgeryTypeForToday();

    List<Surgery> getAllSurgery();

    Surgery addSurgery(int doctorId, String specializationCode, LocalDate surgeryDate, BigDecimal startTime, BigDecimal endTime);

    Surgery updateSurgery(Surgery surgery);
}
