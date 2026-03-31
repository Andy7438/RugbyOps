package com.rugby.service;

import com.rugby.entity.Match;
import com.rugby.repository.MatchRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MatchService {
    
    @Autowired
    private MatchRepository matchRepository;
    
    public List<Match> getAllMatches() {
        return matchRepository.findAll();
    }
    
    public Optional<Match> getMatchById(Long id) {
        return matchRepository.findById(id);
    }
    
    public Match createMatch(Match match) {
        return matchRepository.save(match);
    }
    
    public Match updateMatch(Long id, Match match) {
        Optional<Match> existingOpt = matchRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Match existing = existingOpt.get();
        existing.setHomeTeam(match.getHomeTeam());
        existing.setAwayTeam(match.getAwayTeam());
        existing.setDate(match.getDate());
        existing.setHomeScore(match.getHomeScore());
        existing.setAwayScore(match.getAwayScore());
        existing.setCompetition(match.getCompetition());
        existing.setResult(match.getResult());
        existing.setMatchReport(match.getMatchReport());
        
        return matchRepository.save(existing);
    }
    
    public void deleteMatch(Long id) {
        matchRepository.deleteById(id);
    }
    
    public List<Match> getMatchesByTeam(Long teamId) {
        return matchRepository.findByTeamId(teamId);
    }
}
