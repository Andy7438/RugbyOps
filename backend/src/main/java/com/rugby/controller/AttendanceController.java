package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.Attendance;
import com.rugby.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {
    
    @Autowired
    private AttendanceService attendanceService;
    
    @GetMapping("/training/{trainingId}")
    public ResponseEntity<?> getAttendanceByTraining(@PathVariable Long trainingId) {
        List<Attendance> attendance = attendanceService.getAttendanceByTraining(trainingId);
        return ResponseEntity.ok(ApiResponse.success("Attendance retrieved", attendance));
    }
    
    @GetMapping("/member/{memberId}")
    public ResponseEntity<?> getAttendanceByMember(@PathVariable Long memberId) {
        List<Attendance> attendance = attendanceService.getAttendanceByMember(memberId);
        return ResponseEntity.ok(ApiResponse.success("Attendance retrieved", attendance));
    }
    
    @PostMapping
    public ResponseEntity<?> recordAttendance(@RequestBody Attendance attendance) {
        Attendance recorded = attendanceService.recordAttendance(attendance);
        return ResponseEntity.ok(ApiResponse.success("Attendance recorded", recorded));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteAttendance(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return ResponseEntity.ok(ApiResponse.success("Attendance deleted"));
    }
}
