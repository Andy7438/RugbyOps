package com.rugby.repository;

import com.rugby.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByTrainingId(Long trainingId);
    List<Attendance> findByMemberId(Long memberId);
}
