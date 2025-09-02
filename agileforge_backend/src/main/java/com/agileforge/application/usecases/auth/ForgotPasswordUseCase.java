package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.ForgotPasswordRequest;
import com.agileforge.application.dto.responses.SimpleSuccessResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.services.EmailService;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;


public class ForgotPasswordUseCase {
    

    private final UserRepositoryPort userRepository;
    private final EmailService emailService;
    

    public ForgotPasswordUseCase(UserRepositoryPort userRepository,
                                EmailService emailService) {
        this.userRepository = userRepository;
        this.emailService = emailService;
    }
    

    public SimpleSuccessResponse execute(ForgotPasswordRequest request) {
        
        try {

            Email email = new Email(request.getEmail());
            User user = userRepository.findByEmail(email).orElse(null);
            
 
            if (user != null) {
      
                if (!user.isEmailVerified()) {
 
                    return SimpleSuccessResponse.success(
                        "If an account with that email exists, you will receive a password reset link shortly."
                    );
                }
                
             

                user.requestPasswordReset();
                
           
                userRepository.save(user);
                
        
                emailService.sendPasswordResetEmail(
                    user.getEmail().getValue(),
                    user.getPasswordResetToken()
                );
            }
            
        } catch (Exception e) {

            System.err.println("Error in forgot password process: " + e.getMessage());
        }
        

        return SimpleSuccessResponse.success(
            "If an account with that email exists, you will receive a password reset link shortly."
        );
    }
}