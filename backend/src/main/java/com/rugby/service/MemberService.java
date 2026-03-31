package com.rugby.service;

import com.rugby.entity.Member;
import com.rugby.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class MemberService {
    
    @Autowired
    private MemberRepository memberRepository;
    
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }
    
    public Optional<Member> getMemberById(Long id) {
        return memberRepository.findById(id);
    }
    
    public Member createMember(Member member) {
        return memberRepository.save(member);
    }
    
    public Member updateMember(Long id, Member member) {
        Optional<Member> existingOpt = memberRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        Member existing = existingOpt.get();
        existing.setFirstName(member.getFirstName());
        existing.setLastName(member.getLastName());
        existing.setEmail(member.getEmail());
        existing.setPhone(member.getPhone());
        existing.setDateOfBirth(member.getDateOfBirth());
        existing.setMemberType(member.getMemberType());
        existing.setComplianceStatus(member.getComplianceStatus());
        existing.setTeamId(member.getTeamId());
        existing.setPosition(member.getPosition());
        existing.setAddress(member.getAddress());
        existing.setCity(member.getCity());
        existing.setPostcode(member.getPostcode());
        
        return memberRepository.save(existing);
    }
    
    public void deleteMember(Long id) {
        memberRepository.deleteById(id);
    }
    
    public List<Member> getMembersByTeam(Long teamId) {
        return memberRepository.findByTeamId(teamId);
    }
    
    public List<Member> getMembersByType(String memberType) {
        return memberRepository.findByMemberType(memberType);
    }
    
    public List<Member> getMembersByComplianceStatus(String status) {
        return memberRepository.findByComplianceStatus(status);
    }
}
