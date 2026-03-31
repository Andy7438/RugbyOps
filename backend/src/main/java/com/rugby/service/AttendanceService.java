package com.rugby.service;

import com.rugby.entity.Attendance;
import com.rugby.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AttendanceService {
    
    @Autowired
    private AttendanceRepository attendanceRepository;
    
    public List<Attendance> getAttendanceByTraining(Long trainingId) {
        return attendanceRepository.findByTrainingId(trainingId);
    }
    
    public List<Attendance> getAttendanceByMember(Long memberId) {
        return attendanceRepository.findByMemberId(memberId);
    }
    
    public Attendance recordAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }
    
    public void deleteAttendance(Long id) {
        attendanceRepository.deleteById(id);
    }
}
