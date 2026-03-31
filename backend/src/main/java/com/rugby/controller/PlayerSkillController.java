package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.PlayerSkill;
import com.rugby.service.PlayerSkillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/skills")
public class PlayerSkillController {
    
    @Autowired
    private PlayerSkillService playerSkillService;
    
    @GetMapping
    public ResponseEntity<?> getAllSkills() {
        List<PlayerSkill> skills = playerSkillService.getAllSkills();
        return ResponseEntity.ok(ApiResponse.success("Skills retrieved", skills));
    }
    
    @GetMapping("/member/{memberId}")
    public ResponseEntity<?> getSkillByMemberId(@PathVariable Long memberId) {
        PlayerSkill skill = playerSkillService.getSkillByMemberId(memberId).orElse(null);
        if (skill == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Skill record not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Skill found", skill));
    }
    
    @PostMapping
    public ResponseEntity<?> createOrUpdateSkill(@RequestBody PlayerSkill skill) {
        PlayerSkill saved = playerSkillService.createOrUpdateSkill(skill);
        return ResponseEntity.ok(ApiResponse.success("Skill saved", saved));
    }
    
    @PostMapping("/batch")
    public ResponseEntity<?> getSkillsByMemberIds(@RequestBody List<Long> memberIds) {
        List<PlayerSkill> skills = playerSkillService.getSkillsByMemberIds(memberIds);
        return ResponseEntity.ok(ApiResponse.success("Skills retrieved", skills));
    }
}
