package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Match;
import com.rugby.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/matches")
public class MatchController {
    
    @Autowired
    private MatchService matchService;
    
    @GetMapping
    public ResponseEntity<?> getAllMatches() {
        List<Match> matches = matchService.getAllMatches();
        return ResponseEntity.ok(ApiResponse.success("Matches retrieved", matches));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getMatchById(@PathVariable Long id) {
        Match match = matchService.getMatchById(id).orElse(null);
        if (match == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Match not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Match found", match));
    }
    
    @PostMapping
    public ResponseEntity<?> createMatch(@RequestBody Match match) {
        Match created = matchService.createMatch(match);
        return ResponseEntity.ok(ApiResponse.success("Match created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateMatch(@PathVariable Long id, @RequestBody Match match) {
        Match updated = matchService.updateMatch(id, match);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Match not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Match updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMatch(@PathVariable Long id) {
        matchService.deleteMatch(id);
        return ResponseEntity.ok(ApiResponse.success("Match deleted"));
    }
    
    @GetMapping("/team/{teamId}")
    public ResponseEntity<?> getMatchesByTeam(@PathVariable Long teamId) {
        List<Match> matches = matchService.getMatchesByTeam(teamId);
        return ResponseEntity.ok(ApiResponse.success("Matches retrieved", matches));
    }
}
