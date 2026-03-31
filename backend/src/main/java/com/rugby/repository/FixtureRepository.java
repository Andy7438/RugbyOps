package com.rugby.repository;

import com.rugby.entity.Fixture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface FixtureRepository extends JpaRepository<Fixture, Long> {
    List<Fixture> findByTeamId(Long teamId);
    List<Fixture> findByDateBetween(LocalDate start, LocalDate end);
    List<Fixture> findByStatus(String status);
    List<Fixture> findByDateAfter(LocalDate date);
}
