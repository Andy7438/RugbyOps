package com.rugby.repository;

import com.rugby.entity.Guardian;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface GuardianRepository extends JpaRepository<Guardian, Long> {
    List<Guardian> findByYouthPlayerId(Long youthPlayerId);
    Optional<Guardian> findByEmail(String email);
}
