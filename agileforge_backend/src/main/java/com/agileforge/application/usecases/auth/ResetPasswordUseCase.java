package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.ResetPasswordRequest;
import com.agileforge.application.dto.responses.SimpleSuccessResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;
import com.agileforge.application.ports.services.PasswordEncoder;
import com.agileforge.application.ports.services.EmailService;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Password;


public class ResetPasswordUseCase {
    

    private final UserRepositoryPort userRepository;
    private final RefreshTokenRepositoryPort refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    

    public ResetPasswordUseCase(UserRepositoryPort userRepository,
                               RefreshTokenRepositoryPort refreshTokenRepository,
                               PasswordEncoder passwordEncoder,
                               EmailService emailService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }
    

    public SimpleSuccessResponse execute(ResetPasswordRequest request) {
        
    
        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Password confirmation does not match");
        }
        
     
        User user = userRepository.findByPasswordResetToken(request.getToken())
            .orElseThrow(() -> new RuntimeException("Invalid or expired password reset token"));
        
      
        Password newPassword = new Password(request.getNewPassword());
     
        String encryptedPassword = passwordEncoder.encode(newPassword.getValue());
        
  
        user.resetPassword(request.getToken(), newPassword, encryptedPassword);
        
       
        userRepository.save(user);
        
    
        refreshTokenRepository.deleteAllByUserId(user.getId());
        
  
        // emailService.sendPasswordChangedNotification(user.getEmail().getValue(), user.getName());
        
     
        return SimpleSuccessResponse.success(
            "Password reset successful! You can now log in with your new password."
        );
    }
}