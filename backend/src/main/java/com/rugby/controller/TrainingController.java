package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Training;
import com.rugby.service.TrainingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/trainings")
public class TrainingController {
    
    @Autowired
    private TrainingService trainingService;
    
    @GetMapping
    public ResponseEntity<?> getAllTrainings() {
        List<Training> trainings = trainingService.getAllTrainings();
        return ResponseEntity.ok(ApiResponse.success("Trainings retrieved", trainings));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getTrainingById(@PathVariable Long id) {
        Training training = trainingService.getTrainingById(id).orElse(null);
        if (training == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Training not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Training found", training));
    }
    
    @PostMapping
    public ResponseEntity<?> createTraining(@RequestBody Training training) {
        Training created = trainingService.createTraining(training);
        return ResponseEntity.ok(ApiResponse.success("Training created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTraining(@PathVariable Long id, @RequestBody Training training) {
        Training updated = trainingService.updateTraining(id, training);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Training not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Training updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTraining(@PathVariable Long id) {
        trainingService.deleteTraining(id);
        return ResponseEntity.ok(ApiResponse.success("Training deleted"));
    }
    
    @GetMapping("/team/{teamId}")
    public ResponseEntity<?> getTrainingsByTeam(@PathVariable Long teamId) {
        List<Training> trainings = trainingService.getTrainingsByTeam(teamId);
        return ResponseEntity.ok(ApiResponse.success("Trainings retrieved", trainings));
    }
    
    @GetMapping("/range")
    public ResponseEntity<?> getTrainingsByDateRange(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        List<Training> trainings = trainingService.getTrainingsByDateRange(start, end);
        return ResponseEntity.ok(ApiResponse.success("Trainings retrieved", trainings));
    }
}
