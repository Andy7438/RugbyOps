package com.rugby.service;

import com.rugby.entity.Competition;
import com.rugby.repository.CompetitionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CompetitionService {
    
    @Autowired
    private CompetitionRepository competitionRepository;
    
    public List<Competition> getAllCompetitions() {
        return competitionRepository.findAll();
    }
    
    public Optional<Competition> getCompetitionById(Long id) {
        return competitionRepository.findById(id);
    }
    
    public Competition createCompetition(Competition competition) {
        return competitionRepository.save(competition);
    }
    
    public Competition updateCompetition(Long id, Competition competition) {
        Optional<Competition> existingOpt = competitionRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Competition existing = existingOpt.get();
        existing.setName(competition.getName());
        existing.setType(competition.getType());
        existing.setStatus(competition.getStatus());
        existing.setStartDate(competition.getStartDate());
        existing.setEndDate(competition.getEndDate());
        existing.setDescription(competition.getDescription());
        existing.setTeams(competition.getTeams());
        existing.setMatches(competition.getMatches());
        
        return competitionRepository.save(existing);
    }
    
    public void deleteCompetition(Long id) {
        competitionRepository.deleteById(id);
    }
}
