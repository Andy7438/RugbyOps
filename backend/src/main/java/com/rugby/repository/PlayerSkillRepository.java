package com.rugby.repository;

import com.rugby.entity.PlayerSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PlayerSkillRepository extends JpaRepository<PlayerSkill, Long> {
    Optional<PlayerSkill> findByMemberId(Long memberId);
    List<PlayerSkill> findByMemberIdIn(List<Long> memberIds);
}
