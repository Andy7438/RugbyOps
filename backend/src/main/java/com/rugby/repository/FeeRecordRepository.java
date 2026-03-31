package com.rugby.repository;

import com.rugby.entity.FeeRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface FeeRecordRepository extends JpaRepository<FeeRecord, Long> {
    List<FeeRecord> findByMemberId(Long memberId);
    List<FeeRecord> findByStatus(String status);
}
