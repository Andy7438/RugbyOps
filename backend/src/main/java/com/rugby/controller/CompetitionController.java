package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Competition;
import com.rugby.service.CompetitionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/competitions")
public class CompetitionController {
    
    @Autowired
    private CompetitionService competitionService;
    
    @GetMapping
    public ResponseEntity<?> getAllCompetitions() {
        List<Competition> competitions = competitionService.getAllCompetitions();
        return ResponseEntity.ok(ApiResponse.success("Competitions retrieved", competitions));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getCompetitionById(@PathVariable Long id) {
        Competition competition = competitionService.getCompetitionById(id).orElse(null);
        if (competition == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Competition not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Competition found", competition));
    }
    
    @PostMapping
    public ResponseEntity<?> createCompetition(@RequestBody Competition competition) {
        Competition created = competitionService.createCompetition(competition);
        return ResponseEntity.ok(ApiResponse.success("Competition created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateCompetition(@PathVariable Long id, @RequestBody Competition competition) {
        Competition updated = competitionService.updateCompetition(id, competition);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Competition not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Competition updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCompetition(@PathVariable Long id) {
        competitionService.deleteCompetition(id);
        return ResponseEntity.ok(ApiResponse.success("Competition deleted"));
    }
}
