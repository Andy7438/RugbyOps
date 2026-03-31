package com.rugby.service;

import com.rugby.entity.PlayerSkill;
import com.rugby.repository.PlayerSkillRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class PlayerSkillService {
    
    @Autowired
    private PlayerSkillRepository playerSkillRepository;
    
    public List<PlayerSkill> getAllSkills() {
        return playerSkillRepository.findAll();
    }
    
    public Optional<PlayerSkill> getSkillByMemberId(Long memberId) {
        return playerSkillRepository.findByMemberId(memberId);
    }
    
    public PlayerSkill createOrUpdateSkill(PlayerSkill skill) {
        Optional<PlayerSkill> existingOpt = playerSkillRepository.findByMemberId(skill.getMemberId());
        
        if (existingOpt.isPresent()) {
            PlayerSkill existing = existingOpt.get();
            existing.setPassing(skill.getPassing());
            existing.setTackling(skill.getTackling());
            existing.setKicking(skill.getKicking());
            existing.setBallControl(skill.getBallControl());
            existing.setTeamwork(skill.getTeamwork());
            existing.setComment(skill.getComment());
            existing.setAssessedBy(skill.getAssessedBy());
            return playerSkillRepository.save(existing);
        }
        
        return playerSkillRepository.save(skill);
    }
    
    public List<PlayerSkill> getSkillsByMemberIds(List<Long> memberIds) {
        return playerSkillRepository.findByMemberIdIn(memberIds);
    }
}
