package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Fixture;
import com.rugby.service.FixtureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/fixtures")
public class FixtureController {
    
    @Autowired
    private FixtureService fixtureService;
    
    @GetMapping
    public ResponseEntity<?> getAllFixtures() {
        List<Fixture> fixtures = fixtureService.getAllFixtures();
        return ResponseEntity.ok(ApiResponse.success("Fixtures retrieved", fixtures));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getFixtureById(@PathVariable Long id) {
        Fixture fixture = fixtureService.getFixtureById(id).orElse(null);
        if (fixture == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Fixture not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Fixture found", fixture));
    }
    
    @PostMapping
    public ResponseEntity<?> createFixture(@RequestBody Fixture fixture) {
        Fixture created = fixtureService.createFixture(fixture);
        return ResponseEntity.ok(ApiResponse.success("Fixture created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateFixture(@PathVariable Long id, @RequestBody Fixture fixture) {
        Fixture updated = fixtureService.updateFixture(id, fixture);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Fixture not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Fixture updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFixture(@PathVariable Long id) {
        fixtureService.deleteFixture(id);
        return ResponseEntity.ok(ApiResponse.success("Fixture deleted"));
    }
    
    @GetMapping("/team/{teamId}")
    public ResponseEntity<?> getFixturesByTeam(@PathVariable Long teamId) {
        List<Fixture> fixtures = fixtureService.getFixturesByTeam(teamId);
        return ResponseEntity.ok(ApiResponse.success("Fixtures retrieved", fixtures));
    }
    
    @GetMapping("/upcoming")
    public ResponseEntity<?> getUpcomingFixtures() {
        List<Fixture> fixtures = fixtureService.getUpcomingFixtures();
        return ResponseEntity.ok(ApiResponse.success("Upcoming fixtures retrieved", fixtures));
    }
}
