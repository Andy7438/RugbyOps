package com.rugby.repository;

import com.rugby.entity.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TeamRepository extends JpaRepository<Team, Long> {
    List<Team> findByLevel(String level);
    Optional<Team> findByName(String name);
    List<Team> findByCoachId(Long coachId);
}
