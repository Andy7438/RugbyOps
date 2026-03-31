package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.entity.FeeRecord;
import com.rugby.service.FeeRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/fees")
public class FeeRecordController {
    
    @Autowired
    private FeeRecordService feeRecordService;
    
    @GetMapping
    public ResponseEntity<?> getAllFeeRecords() {
        List<FeeRecord> records = feeRecordService.getAllFeeRecords();
        return ResponseEntity.ok(ApiResponse.success("Fee records retrieved", records));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getFeeRecordById(@PathVariable Long id) {
        FeeRecord record = feeRecordService.getFeeRecordById(id).orElse(null);
        if (record == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Fee record not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Fee record found", record));
    }
    
    @GetMapping("/member/{memberId}")
    public ResponseEntity<?> getFeeRecordsByMember(@PathVariable Long memberId) {
        List<FeeRecord> records = feeRecordService.getFeeRecordsByMember(memberId);
        return ResponseEntity.ok(ApiResponse.success("Fee records retrieved", records));
    }
    
    @PostMapping
    public ResponseEntity<?> createFeeRecord(@RequestBody FeeRecord record) {
        FeeRecord created = feeRecordService.createFeeRecord(record);
        return ResponseEntity.ok(ApiResponse.success("Fee record created", created));
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<?> updateFeeRecord(@PathVariable Long id, @RequestBody FeeRecord record) {
        FeeRecord updated = feeRecordService.updateFeeRecord(id, record);
        if (updated == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Fee record not found"));
        }
        return ResponseEntity.ok(ApiResponse.success("Fee record updated", updated));
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteFeeRecord(@PathVariable Long id) {
        feeRecordService.deleteFeeRecord(id);
        return ResponseEntity.ok(ApiResponse.success("Fee record deleted"));
    }
}
