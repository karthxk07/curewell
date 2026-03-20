package com.github.karthxk07.curewell.controller;

import com.github.karthxk07.curewell.dto.SurgeryRequest;
import com.github.karthxk07.curewell.entity.Surgery;
import com.github.karthxk07.curewell.service.SurgeryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/surgeries")
public class SurgeryController {

  @Autowired
  private SurgeryService surgeryService;

  @GetMapping("/today")
  public ResponseEntity<List<Surgery>> getAllSurgeryTypeForToday() {
    List<Surgery> surgeries = surgeryService.getAllSurgeryTypeForToday();
    return new ResponseEntity<>(surgeries, HttpStatus.OK);
  }

 
  @PutMapping
  public ResponseEntity<Surgery> updateSurgery(@RequestBody Surgery surgery) {
    Surgery updatedSurgery = surgeryService.updateSurgery(surgery);
    if (updatedSurgery != null) {
      return new ResponseEntity<>(updatedSurgery, HttpStatus.OK);
    }
    return new ResponseEntity<>(HttpStatus.NOT_FOUND);
  }

  @PostMapping
  public ResponseEntity<Surgery> addSurgery(@RequestBody SurgeryRequest request) {
    Surgery createdSurgery = surgeryService.addSurgery(
        request.getDoctorId(), 
        request.getSpecializationCode(), 
        request.getSurgeryDate(), 
        request.getStartTime(), 
        request.getEndTime()
    );
    return new ResponseEntity<>(createdSurgery, HttpStatus.CREATED);
  }

  
  @GetMapping
  public ResponseEntity<List<Surgery>> getAllSurgery() {
    List<Surgery> surgeries = surgeryService.getAllSurgery();
    return new ResponseEntity<>(surgeries, HttpStatus.OK);
  }
}
