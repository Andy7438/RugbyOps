package com.rugby.service;

import com.rugby.entity.Team;
import com.rugby.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class TeamService {
    
    @Autowired
    private TeamRepository teamRepository;
    
    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }
    
    public Optional<Team> getTeamById(Long id) {
        return teamRepository.findById(id);
    }
    
    public Team createTeam(Team team) {
        return teamRepository.save(team);
    }
    
    public Team updateTeam(Long id, Team team) {
        Optional<Team> existingOpt = teamRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Team existing = existingOpt.get();
        existing.setName(team.getName());
        existing.setLevel(team.getLevel());
        existing.setAgeGroup(team.getAgeGroup());
        existing.setCoachId(team.getCoachId());
        existing.setCoachName(team.getCoachName());
        existing.setTrainingDay(team.getTrainingDay());
        existing.setTrainingTime(team.getTrainingTime());
        existing.setVenue(team.getVenue());
        
        return teamRepository.save(existing);
    }
    
    public void deleteTeam(Long id) {
        teamRepository.deleteById(id);
    }
    
    public List<Team> getTeamsByLevel(String level) {
        return teamRepository.findByLevel(level);
    }
}
