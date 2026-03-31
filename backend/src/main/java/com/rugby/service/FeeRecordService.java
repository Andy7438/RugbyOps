package com.rugby.service;

import com.rugby.entity.FeeRecord;
import com.rugby.repository.FeeRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class FeeRecordService {
    
    @Autowired
    private FeeRecordRepository feeRecordRepository;
    
    public List<FeeRecord> getAllFeeRecords() {
        return feeRecordRepository.findAll();
    }
    
    public Optional<FeeRecord> getFeeRecordById(Long id) {
        return feeRecordRepository.findById(id);
    }
    
    public List<FeeRecord> getFeeRecordsByMember(Long memberId) {
        return feeRecordRepository.findByMemberId(memberId);
    }
    
    public FeeRecord createFeeRecord(FeeRecord feeRecord) {
        return feeRecordRepository.save(feeRecord);
    }
    
    public FeeRecord updateFeeRecord(Long id, FeeRecord feeRecord) {
        Optional<FeeRecord> existingOpt = feeRecordRepository.findById(id);
        if (existingOpt.isEmpty()) {
            return null;
        }
        
        FeeRecord existing = existingOpt.get();
        existing.setFeeType(feeRecord.getFeeType());
        existing.setAmount(feeRecord.getAmount());
        existing.setDueDate(feeRecord.getDueDate());
        existing.setPaidDate(feeRecord.getPaidDate());
        existing.setStatus(feeRecord.getStatus());
        existing.setPaymentMethod(feeRecord.getPaymentMethod());
        
        return feeRecordRepository.save(existing);
    }
    
    public void deleteFeeRecord(Long id) {
        feeRecordRepository.deleteById(id);
    }
}
