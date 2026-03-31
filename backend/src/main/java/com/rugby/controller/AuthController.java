package com.rugby.controller;

import com.rugby.dto.ApiResponse;
import com.rugby.dto.LoginRequest;
import com.rugby.dto.LoginResponse;
import com.rugby.dto.RegisterRequest;
import com.rugby.entity.User;
import com.rugby.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @Autowired
    private AuthService authService;
    
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        LoginResponse response = authService.login(request);
        if (response == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Invalid username or password"));
        }
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }
    
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        boolean success = authService.register(request);
        if (!success) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Username or email already exists"));
        }
        return ResponseEntity.ok(ApiResponse.success("Registration successful"));
    }
    
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Not authenticated"));
        }
        
        User user = authService.getCurrentUser(userDetails.getUsername()).orElse(null);
        if (user == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("User not found"));
        }
        
        return ResponseEntity.ok(ApiResponse.success("User found", user));
    }
    
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody User updatedUser) {
        
        if (userDetails == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Not authenticated"));
        }
        
        User user = authService.updateProfile(userDetails.getUsername(), updatedUser);
        if (user == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Failed to update profile"));
        }
        
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", user));
    }
    
    @PostMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestBody ChangePasswordRequest request) {
        
        if (userDetails == null) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Not authenticated"));
        }
        
        boolean success = authService.changePassword(
                userDetails.getUsername(),
                request.getCurrentPassword(),
                request.getNewPassword()
        );
        
        if (!success) {
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error("Current password is incorrect"));
        }
        
        return ResponseEntity.ok(ApiResponse.success("Password changed successfully"));
    }
    
    public static class ChangePasswordRequest {
        private String currentPassword;
        private String newPassword;
        
        public String getCurrentPassword() { return currentPassword; }
        public void setCurrentPassword(String currentPassword) { this.currentPassword = currentPassword; }
        
        public String getNewPassword() { return newPassword; }
        public void setNewPassword(String newPassword) { this.newPassword = newPassword; }
    }
}
