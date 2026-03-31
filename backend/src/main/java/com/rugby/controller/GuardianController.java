package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Guardian;
import com.rugby.service.GuardianService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/guardians")
public class GuardianController {
    
    @Autowired
    private GuardianService guardianService;
    
    @GetMapping
    public ResponseEntity<?> getAllGuardians() {
        List<Guardian> guardians = guardianService.getAllGuardians();
        return ResponseEntity.ok(ApiResponse.success("Guardians retrieved", guardians));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getGuardianById(@PathVariable Long id) {
        Guardian guardian = guardianService.getGuardianById(id).orElse(null);
        if (guardian == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Guardian not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Guardian found", guardian));
    }
    
    @GetMapping("/youth-player/{youthPlayerId}")
    public ResponseEntity<?> getGuardiansByYouthPlayer(@PathVariable Long youthPlayerId) {
        List<Guardian> guardians = guardianService.getGuardiansByYouthPlayer(youthPlayerId);
        return ResponseEntity.ok(ApiResponse.success("Guardians retrieved", guardians));
    }
    
    @PostMapping
    public ResponseEntity<?> createGuardian(@RequestBody Guardian guardian) {
        Guardian created = guardianService.createGuardian(guardian);
        return ResponseEntity.ok(ApiResponse.success("Guardian created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateGuardian(@PathVariable Long id, @RequestBody Guardian guardian) {
        Guardian updated = guardianService.updateGuardian(id, guardian);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Guardian not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Guardian updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGuardian(@PathVariable Long id) {
        guardianService.deleteGuardian(id);
        return ResponseEntity.ok(ApiResponse.success("Guardian deleted"));
    }
}
