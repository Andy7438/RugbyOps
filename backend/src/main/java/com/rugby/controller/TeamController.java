package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Team;
import com.rugby.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/teams")
public class TeamController {
    
    @Autowired
    private TeamService teamService;
    
    @GetMapping
    public ResponseEntity<?> getAllTeams() {
        List<Team> teams = teamService.getAllTeams();
        return ResponseEntity.ok(ApiResponse.success("Teams retrieved", teams));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getTeamById(@PathVariable Long id) {
        Team team = teamService.getTeamById(id).orElse(null);
        if (team == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Team not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Team found", team));
    }
    
    @PostMapping
    public ResponseEntity<?> createTeam(@RequestBody Team team) {
        Team created = teamService.createTeam(team);
        return ResponseEntity.ok(ApiResponse.success("Team created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateTeam(@PathVariable Long id, @RequestBody Team team) {
        Team updated = teamService.updateTeam(id, team);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Team not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Team updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTeam(@PathVariable Long id) {
        teamService.deleteTeam(id);
        return ResponseEntity.ok(ApiResponse.success("Team deleted"));
    }
    
    @GetMapping("/level/{level}")
    public ResponseEntity<?> getTeamsByLevel(@PathVariable String level) {
        List<Team> teams = teamService.getTeamsByLevel(level);
        return ResponseEntity.ok(ApiResponse.success("Teams retrieved", teams));
    }
}
