package com.rugby.repository;

import com.rugby.entity.Member;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface MemberRepository extends JpaRepository<Member, Long> {
    List<Member> findByTeamId(Long teamId);
    List<Member> findByMemberType(String memberType);
    List<Member> findByComplianceStatus(String complianceStatus);
    Optional<Member> findByEmail(String email);
    Optional<Member> findByUserId(Long userId);
}
