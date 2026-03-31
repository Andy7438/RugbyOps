package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Member;
import com.rugby.service.MemberService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/members")
public class MemberController {
    
    @Autowired
    private MemberService memberService;
    
    @GetMapping
    public ResponseEntity<?> getAllMembers() {
        List<Member> members = memberService.getAllMembers();
        return ResponseEntity.ok(ApiResponse.success("Members retrieved", members));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getMemberById(@PathVariable Long id) {
        Member member = memberService.getMemberById(id).orElse(null);
        if (member == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Member not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Member found", member));
    }
    
    @PostMapping
    public ResponseEntity<?> createMember(@RequestBody Member member) {
        Member created = memberService.createMember(member);
        return ResponseEntity.ok(ApiResponse.success("Member created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateMember(@PathVariable Long id, @RequestBody Member member) {
        Member updated = memberService.updateMember(id, member);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Member not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Member updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMember(@PathVariable Long id) {
        memberService.deleteMember(id);
        return ResponseEntity.ok(ApiResponse.success("Member deleted"));
    }
    
    @GetMapping("/team/{teamId}")
    public ResponseEntity<?> getMembersByTeam(@PathVariable Long teamId) {
        List<Member> members = memberService.getMembersByTeam(teamId);
        return ResponseEntity.ok(ApiResponse.success("Members retrieved", members));
    }
    
    @GetMapping("/type/{memberType}")
    public ResponseEntity<?> getMembersByType(@PathVariable String memberType) {
        List<Member> members = memberService.getMembersByType(memberType);
        return ResponseEntity.ok(ApiResponse.success("Members retrieved", members));
    }
}
