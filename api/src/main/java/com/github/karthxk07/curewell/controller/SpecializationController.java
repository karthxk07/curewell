package com.github.karthxk07.curewell.controller;

import com.github.karthxk07.curewell.entity.Specialization;
import com.github.karthxk07.curewell.service.SpecializationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/specializations")
public class SpecializationController {

  @Autowired
  private SpecializationService specializationService;

  @GetMapping
  public ResponseEntity<List<Specialization>> getAllSpecializations() {
    List<Specialization> specializations = specializationService.getAllSpecializations();
    return new ResponseEntity<>(specializations, HttpStatus.OK);
  }

  @PostMapping
  public ResponseEntity<Specialization> addSpecialization(@RequestBody Specialization specialization) {
    Specialization createdSpecialization = specializationService.addSpecialization(specialization);
    return new ResponseEntity<>(createdSpecialization, HttpStatus.CREATED);
  }
}
