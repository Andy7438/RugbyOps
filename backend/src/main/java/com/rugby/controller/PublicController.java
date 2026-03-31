package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Fixture;
import com.rugby.entity.Match;
import com.rugby.service.FixtureService;
import com.rugby.service.MatchService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/public")
public class PublicController {
    
    @Autowired
    private FixtureService fixtureService;
    
    @Autowired
    private MatchService matchService;
    
    @GetMapping("/fixtures")
    public ResponseEntity<?> getPublicFixtures() {
        List<Fixture> fixtures = fixtureService.getUpcomingFixtures();
        return ResponseEntity.ok(ApiResponse.success("Fixtures retrieved", fixtures));
    }
    
    @GetMapping("/results")
    public ResponseEntity<?> getPublicResults() {
        List<Match> matches = matchService.getAllMatches();
        return ResponseEntity.ok(ApiResponse.success("Results retrieved", matches));
    }
}
