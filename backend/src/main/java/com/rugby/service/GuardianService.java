package com.rugby.service;

import com.rugby.entity.Guardian;
import com.rugby.repository.GuardianRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class GuardianService {
    
    @Autowired
    private GuardianRepository guardianRepository;
    
    public List<Guardian> getAllGuardians() {
        return guardianRepository.findAll();
    }
    
    public Optional<Guardian> getGuardianById(Long id) {
        return guardianRepository.findById(id);
    }
    
    public List<Guardian> getGuardiansByYouthPlayer(Long youthPlayerId) {
        return guardianRepository.findByYouthPlayerId(youthPlayerId);
    }
    
    public Guardian createGuardian(Guardian guardian) {
        return guardianRepository.save(guardian);
    }
    
    public Guardian updateGuardian(Long id, Guardian guardian) {
        Optional<Guardian> existingOpt = guardianRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Guardian existing = existingOpt.get();
        existing.setName(guardian.getName());
        existing.setEmail(guardian.getEmail());
        existing.setPhone(guardian.getPhone());
        existing.setRelationship(guardian.getRelationship());
        
        return guardianRepository.save(existing);
    }
    
    public void deleteGuardian(Long id) {
        guardianRepository.deleteById(id);
    }
}
