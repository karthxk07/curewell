package com.github.karthxk07.curewell.controller;

import com.github.karthxk07.curewell.dto.DoctorSpecializationRequest;
import com.github.karthxk07.curewell.entity.Doctor;
import com.github.karthxk07.curewell.entity.DoctorSpecialization;
import com.github.karthxk07.curewell.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/doctors")
public class DoctorController {

  @Autowired
  private DoctorService doctorService;

  @PostMapping
  public ResponseEntity<Doctor> addDoctor(@RequestBody Doctor doctor) {
    Doctor createdDoctor = doctorService.addDoctor(doctor);
    return new ResponseEntity<>(createdDoctor, HttpStatus.CREATED);
  }

  @GetMapping
  public ResponseEntity<List<Doctor>> getAllDoctors() {
    List<Doctor> doctors = doctorService.getAllDoctors();
    return new ResponseEntity<>(doctors, HttpStatus.OK);
  }

  @PutMapping
  public ResponseEntity<Doctor> updateDoctorDetails(@RequestBody Doctor doctor) {
    Doctor updatedDoctor = doctorService.updateDoctorDetails(doctor);
    if (updatedDoctor != null) {
      return new ResponseEntity<>(updatedDoctor, HttpStatus.OK);
    }
    return new ResponseEntity<>(HttpStatus.NOT_FOUND);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> deleteDoctor(@PathVariable("id") int doctorId) {
    doctorService.deleteDoctor(doctorId);
    return new ResponseEntity<>(HttpStatus.NO_CONTENT);
  }

  @GetMapping("/specialization/{code}")
  public ResponseEntity<List<Doctor>> getDoctorsBySpecializationCode(@PathVariable("code") String specializationCode) {
    List<Doctor> doctors = doctorService.getDoctorsBySpecializationCode(specializationCode);
    return new ResponseEntity<>(doctors, HttpStatus.OK);
  }

  @PostMapping("/{doctorId}/specializations")
  public ResponseEntity<DoctorSpecialization> addSpecializationToDoctor(
      @PathVariable int doctorId,
      @RequestBody DoctorSpecializationRequest request) {
    DoctorSpecialization doctorSpecialization = doctorService.addSpecializationToDoctor(
        doctorId, request.getSpecializationCode(), request.getSpecializationDate());
    return new ResponseEntity<>(doctorSpecialization, HttpStatus.CREATED);
  }

  @DeleteMapping("/{doctorId}/specializations/{specializationCode}")
  public ResponseEntity<Void> removeSpecializationFromDoctor(
      @PathVariable int doctorId,
      @PathVariable String specializationCode) {
    doctorService.removeSpecializationFromDoctor(doctorId, specializationCode);
    return new ResponseEntity<>(HttpStatus.NO_CONTENT); 
      }
}
