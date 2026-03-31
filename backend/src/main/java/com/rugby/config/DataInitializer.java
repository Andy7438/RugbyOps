package com.rugby.config;

import com.rugby.entity.*;
import com.rugby.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private MemberRepository memberRepository;
    
    @Autowired
    private TeamRepository teamRepository;
    
    @Autowired
    private TrainingRepository trainingRepository;
    
    @Autowired
    private FixtureRepository fixtureRepository;
    
    @Autowired
    private MatchRepository matchRepository;
    
    @Autowired
    private CompetitionRepository competitionRepository;
    
    @Autowired
    private NotificationRepository notificationRepository;
    
    @Autowired
    private PlayerSkillRepository playerSkillRepository;
    
    @Autowired
    private FeeRecordRepository feeRecordRepository;
    
    @Autowired
    private GuardianRepository guardianRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        if (userRepository.count() > 0) {
            return;
        }
        
        User admin = new User("admin", passwordEncoder.encode("admin123"), "admin@rugby.com", "Admin", "User", "chairperson");
        userRepository.save(admin);
        
        User coach = new User("coach", passwordEncoder.encode("coach123"), "coach@rugby.com", "John", "Coach", "coach");
        userRepository.save(coach);
        
        User assistant = new User("assistant", passwordEncoder.encode("assistant123"), "assistant@rugby.com", "Mary", "Smith", "membership_assistant");
        userRepository.save(assistant);
        
        User event = new User("event", passwordEncoder.encode("event123"), "event@rugby.com", "Bob", "Jones", "event_assistant");
        userRepository.save(event);
        
        User player = new User("player", passwordEncoder.encode("player123"), "player@rugby.com", "James", "Wilson", "player_member");
        userRepository.save(player);
        
        User youth = new User("youth", passwordEncoder.encode("youth123"), "youth@rugby.com", "Emma", "Davis", "youth_player");
        userRepository.save(youth);
        
        User nonPlayer = new User("nonplayer", passwordEncoder.encode("nonplayer123"), "nonplayer@rugby.com", "David", "Miller", "non_player_member");
        userRepository.save(nonPlayer);
        
        Team seniorA = new Team();
        seniorA.setName("Senior A");
        seniorA.setLevel("senior");
        seniorA.setAgeGroup("18+");
        seniorA.setCoachId(2L);
        seniorA.setCoachName("John Coach");
        seniorA.setTrainingDay("Tuesday, Thursday");
        seniorA.setTrainingTime("19:00 - 21:00");
        seniorA.setVenue("Main Pitch");
        teamRepository.save(seniorA);
        
        Team seniorB = new Team();
        seniorB.setName("Senior B");
        seniorB.setLevel("senior");
        seniorB.setAgeGroup("18+");
        seniorB.setCoachName("Sarah Coach");
        seniorB.setTrainingDay("Monday, Wednesday");
        seniorB.setTrainingTime("18:30 - 20:30");
        seniorB.setVenue("Training Ground");
        teamRepository.save(seniorB);
        
        Team midiU18 = new Team();
        midiU18.setName("Midi U18");
        midiU18.setLevel("midi");
        midiU18.setAgeGroup("U18");
        midiU18.setCoachName("Mike Coach");
        midiU18.setTrainingDay("Tuesday, Thursday");
        midiU18.setTrainingTime("17:00 - 18:30");
        midiU18.setVenue("Main Pitch");
        teamRepository.save(midiU18);
        
        Team midiU16 = new Team();
        midiU16.setName("Midi U16");
        midiU16.setLevel("midi");
        midiU16.setAgeGroup("U16");
        midiU16.setCoachName("Lisa Coach");
        midiU16.setTrainingDay("Wednesday, Friday");
        midiU16.setTrainingTime("16:00 - 17:30");
        midiU16.setVenue("Training Ground");
        teamRepository.save(midiU16);
        
        Member member1 = new Member();
        member1.setUserId(5L);
        member1.setFirstName("James");
        member1.setLastName("Wilson");
        member1.setEmail("player@rugby.com");
        member1.setPhone("+44 7700 900001");
        member1.setDateOfBirth(LocalDate.of(1995, 3, 15));
        member1.setMemberType("player_member");
        member1.setComplianceStatus("valid");
        member1.setTeamId(1L);
        member1.setPosition("Prop");
        member1.setJoinedDate(LocalDate.of(2023, 9, 1));
        memberRepository.save(member1);
        
        Member member2 = new Member();
        member2.setFirstName("Emma");
        member2.setLastName("Davis");
        member2.setEmail("emma.davis@email.com");
        member2.setPhone("+44 7700 900002");
        member2.setDateOfBirth(LocalDate.of(2012, 5, 20));
        member2.setMemberType("youth_player");
        member2.setComplianceStatus("valid");
        member2.setTeamId(4L);
        member2.setPosition("Centre");
        member2.setJoinedDate(LocalDate.of(2024, 1, 15));
        memberRepository.save(member2);
        
        Member member3 = new Member();
        member3.setFirstName("Michael");
        member3.setLastName("Brown");
        member3.setEmail("michael.brown@email.com");
        member3.setPhone("+44 7700 900003");
        member3.setDateOfBirth(LocalDate.of(1990, 8, 10));
        member3.setMemberType("player_member");
        member3.setComplianceStatus("valid");
        member3.setTeamId(1L);
        member3.setPosition("Lock");
        member3.setJoinedDate(LocalDate.of(2022, 3, 1));
        memberRepository.save(member3);
        
        Member member4 = new Member();
        member4.setUserId(7L);
        member4.setFirstName("David");
        member4.setLastName("Miller");
        member4.setEmail("nonplayer@rugby.com");
        member4.setPhone("+44 7700 900004");
        member4.setDateOfBirth(LocalDate.of(1985, 12, 5));
        member4.setMemberType("non_player_member");
        member4.setComplianceStatus("valid");
        member4.setJoinedDate(LocalDate.of(2023, 6, 1));
        memberRepository.save(member4);
        
        PlayerSkill skill1 = new PlayerSkill();
        skill1.setMemberId(1L);
        skill1.setMemberName("James Wilson");
        skill1.setPassing(4);
        skill1.setTackling(3);
        skill1.setKicking(4);
        skill1.setBallControl(5);
        skill1.setTeamwork(4);
        skill1.setComment("Great improvement in ball control");
        skill1.setAssessedBy("John Coach");
        skill1.setAssessedDate(LocalDateTime.now());
        playerSkillRepository.save(skill1);
        
        Training training1 = new Training();
        training1.setTeamId(1L);
        training1.setTeamName("Senior A");
        training1.setDate(LocalDate.now().plusDays(2));
        training1.setTime("19:00 - 21:00");
        training1.setLocation("Main Pitch");
        training1.setType("skills");
        training1.setStatus("scheduled");
        training1.setTotalPlayers(22);
        trainingRepository.save(training1);
        
        Training training2 = new Training();
        training2.setTeamId(1L);
        training2.setTeamName("Senior A");
        training2.setDate(LocalDate.now().minusDays(1));
        training2.setTime("19:00 - 21:00");
        training2.setLocation("Main Pitch");
        training2.setType("fitness");
        training2.setStatus("completed");
        training2.setAttendanceCount(18);
        training2.setTotalPlayers(22);
        trainingRepository.save(training2);
        
        Fixture fixture1 = new Fixture();
        fixture1.setHomeTeam("Senior A");
        fixture1.setAwayTeam("Edinburgh RFC");
        fixture1.setDate(LocalDate.now().plusDays(7));
        fixture1.setTime("15:00");
        fixture1.setVenue("Main Pitch");
        fixture1.setCompetition("Scottish League Division 1");
        fixture1.setMatchType("league");
        fixture1.setStatus("upcoming");
        fixture1.setReferee("TBC");
        fixture1.setTeamId(1L);
        fixtureRepository.save(fixture1);
        
        Fixture fixture2 = new Fixture();
        fixture2.setHomeTeam("Glasgow Hawks");
        fixture2.setAwayTeam("Senior A");
        fixture2.setDate(LocalDate.now().minusDays(5));
        fixture2.setTime("14:00");
        fixture2.setVenue("Away");
        fixture2.setCompetition("Scottish League Division 1");
        fixture2.setMatchType("league");
        fixture2.setStatus("completed");
        fixture2.setHomeScore(15);
        fixture2.setAwayScore(28);
        fixture2.setTeamId(1L);
        fixtureRepository.save(fixture2);
        
        Match match1 = new Match();
        match1.setFixtureId(2L);
        match1.setHomeTeam("Glasgow Hawks");
        match1.setAwayTeam("Senior A");
        match1.setDate(LocalDate.now().minusDays(5));
        match1.setHomeScore(15);
        match1.setAwayScore(28);
        match1.setCompetition("Scottish League Division 1");
        match1.setResult("Win");
        match1.setMatchReport("Excellent performance with strong forward play");
        match1.setTeamId(1L);
        matchRepository.save(match1);
        
        Competition competition1 = new Competition();
        competition1.setName("Scottish League Division 1");
        competition1.setType("league");
        competition1.setStatus("active");
        competition1.setStartDate(LocalDate.of(2025, 9, 1));
        competition1.setEndDate(LocalDate.of(2026, 4, 30));
        competition1.setDescription("The premier rugby league in Scotland");
        competition1.setTeams(10);
        competition1.setMatches(45);
        competitionRepository.save(competition1);
        
        Notification notif1 = new Notification();
        notif1.setUserId(5L);
        notif1.setTitle("Upcoming Match");
        notif1.setMessage("Senior A vs Edinburgh RFC on " + LocalDate.now().plusDays(7));
        notif1.setType("match");
        notif1.setRead(false);
        notif1.setActionUrl("/pages/fixture/fixture-detail.html?id=1");
        notificationRepository.save(notif1);
        
        Notification notif2 = new Notification();
        notif2.setUserId(5L);
        notif2.setTitle("Training Reminder");
        notif2.setMessage("Training tomorrow at 19:00 on Main Pitch");
        notif2.setType("training");
        notif2.setRead(false);
        notif2.setActionUrl("/pages/training/training-detail.html?id=1");
        notificationRepository.save(notif2);
        
        FeeRecord fee1 = new FeeRecord();
        fee1.setMemberId(1L);
        fee1.setMemberName("James Wilson");
        fee1.setFeeType("annual");
        fee1.setAmount(150.00);
        fee1.setDueDate(LocalDate.of(2026, 3, 1));
        fee1.setPaidDate(LocalDate.of(2026, 2, 28));
        fee1.setStatus("paid");
        fee1.setPaymentMethod("card");
        feeRecordRepository.save(fee1);
        
        FeeRecord fee2 = new FeeRecord();
        fee2.setMemberId(2L);
        fee2.setMemberName("Emma Davis");
        fee2.setFeeType("annual");
        fee2.setAmount(100.00);
        fee2.setDueDate(LocalDate.of(2026, 3, 1));
        fee2.setStatus("pending");
        feeRecordRepository.save(fee2);
        
        Guardian guardian1 = new Guardian();
        guardian1.setName("Robert Davis");
        guardian1.setEmail("robert.davis@email.com");
        guardian1.setPhone("+44 7700 800001");
        guardian1.setRelationship("parent");
        guardian1.setYouthPlayerId(2L);
        guardian1.setYouthPlayerName("Emma Davis");
        guardianRepository.save(guardian1);
        
        System.out.println("Test data initialized successfully!");
    }
}
