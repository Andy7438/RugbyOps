package com.rugby.repository;

import com.rugby.entity.Training;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TrainingRepository extends JpaRepository<Training, Long> {
    List<Training> findByTeamId(Long teamId);
    List<Training> findByDateBetween(LocalDate start, LocalDate end);
    List<Training> findByStatus(String status);
}
