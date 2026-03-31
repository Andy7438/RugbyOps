package com.rugby.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "player_skills")
public class PlayerSkill {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "member_id")
    private Long memberId;
    
    @Column(name = "member_name")
    private String memberName;
    
    private Integer passing;
    
    private Integer tackling;
    
    private Integer kicking;
    
    @Column(name = "ball_control")
    private Integer ballControl;
    
    private Integer teamwork;
    
    private String comment;
    
    @Column(name = "assessed_by")
    private String assessedBy;
    
    @Column(name = "assessed_date")
    private LocalDateTime assessedDate;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (assessedDate == null) {
            assessedDate = LocalDateTime.now();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public Long getMemberId() { return memberId; }
    public void setMemberId(Long memberId) { this.memberId = memberId; }
    
    public String getMemberName() { return memberName; }
    public void setMemberName(String memberName) { this.memberName = memberName; }
    
    public Integer getPassing() { return passing; }
    public void setPassing(Integer passing) { this.passing = passing; }
    
    public Integer getTackling() { return tackling; }
    public void setTackling(Integer tackling) { this.tackling = tackling; }
    
    public Integer getKicking() { return kicking; }
    public void setKicking(Integer kicking) { this.kicking = kicking; }
    
    public Integer getBallControl() { return ballControl; }
    public void setBallControl(Integer ballControl) { this.ballControl = ballControl; }
    
    public Integer getTeamwork() { return teamwork; }
    public void setTeamwork(Integer teamwork) { this.teamwork = teamwork; }
    
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
    
    public String getAssessedBy() { return assessedBy; }
    public void setAssessedBy(String assessedBy) { this.assessedBy = assessedBy; }
    
    public LocalDateTime getAssessedDate() { return assessedDate; }
    public void setAssessedDate(LocalDateTime assessedDate) { this.assessedDate = assessedDate; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
