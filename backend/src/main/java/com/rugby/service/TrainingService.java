package com.rugby.service;

import com.rugby.entity.Training;
import com.rugby.repository.TrainingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TrainingService {
    
    @Autowired
    private TrainingRepository trainingRepository;
    
    public List<Training> getAllTrainings() {
        return trainingRepository.findAll();
    }
    
    public Optional<Training> getTrainingById(Long id) {
        return trainingRepository.findById(id);
    }
    
    public Training createTraining(Training training) {
        return trainingRepository.save(training);
    }
    
    public Training updateTraining(Long id, Training training) {
        Optional<Training> existingOpt = trainingRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Training existing = existingOpt.get();
        existing.setTeamId(training.getTeamId());
        existing.setTeamName(training.getTeamName());
        existing.setDate(training.getDate());
        existing.setTime(training.getTime());
        existing.setLocation(training.getLocation());
        existing.setType(training.getType());
        existing.setStatus(training.getStatus());
        existing.setNotes(training.getNotes());
        existing.setAttendanceCount(training.getAttendanceCount());
        existing.setTotalPlayers(training.getTotalPlayers());
        
        return trainingRepository.save(existing);
    }
    
    public void deleteTraining(Long id) {
        trainingRepository.deleteById(id);
    }
    
    public List<Training> getTrainingsByTeam(Long teamId) {
        return trainingRepository.findByTeamId(teamId);
    }
    
    public List<Training> getTrainingsByDateRange(LocalDate start, LocalDate end) {
        return trainingRepository.findByDateBetween(start, end);
    }
}
