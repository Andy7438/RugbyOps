package com.rugby.service;

import com.rugby.entity.Fixture;
import com.rugby.repository.FixtureRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class FixtureService {
    
    @Autowired
    private FixtureRepository fixtureRepository;
    
    public List<Fixture> getAllFixtures() {
        return fixtureRepository.findAll();
    }
    
    public Optional<Fixture> getFixtureById(Long id) {
        return fixtureRepository.findById(id);
    }
    
    public Fixture createFixture(Fixture fixture) {
        return fixtureRepository.save(fixture);
    }
    
    public Fixture updateFixture(Long id, Fixture fixture) {
        Optional<Fixture> existingOpt = fixtureRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Fixture existing = existingOpt.get();
        existing.setHomeTeam(fixture.getHomeTeam());
        existing.setAwayTeam(fixture.getAwayTeam());
        existing.setDate(fixture.getDate());
        existing.setTime(fixture.getTime());
        existing.setVenue(fixture.getVenue());
        existing.setCompetition(fixture.getCompetition());
        existing.setMatchType(fixture.getMatchType());
        existing.setStatus(fixture.getStatus());
        existing.setReferee(fixture.getReferee());
        existing.setNotes(fixture.getNotes());
        existing.setHomeScore(fixture.getHomeScore());
        existing.setAwayScore(fixture.getAwayScore());
        
        return fixtureRepository.save(existing);
    }
    
    public void deleteFixture(Long id) {
        fixtureRepository.deleteById(id);
    }
    
    public List<Fixture> getFixturesByTeam(Long teamId) {
        return fixtureRepository.findByTeamId(teamId);
    }
    
    public List<Fixture> getUpcomingFixtures() {
        return fixtureRepository.findByDateAfter(LocalDate.now());
    }
}
