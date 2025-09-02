package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.ResendVerificationEmailRequest;
import com.agileforge.application.dto.responses.SimpleSuccessResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.services.EmailService;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;


public class ResendVerificationEmailUseCase {
    

    private final UserRepositoryPort userRepository;
    private final EmailService emailService;
    

    public ResendVerificationEmailUseCase(UserRepositoryPort userRepository,
                                         EmailService emailService) {
        this.userRepository = userRepository;
        this.emailService = emailService;
    }
    

    public SimpleSuccessResponse execute(ResendVerificationEmailRequest request) {
        
        System.out.println(" Processing resend verification email request");
        System.out.println(" Email: " + request.getEmail());
        
        try {
          
            Email email = new Email(request.getEmail()); 
            
         
            User user = userRepository.findByEmail(email).orElse(null);
            
           
            if (user == null) {
                System.out.println(" No user found with email: " + request.getEmail());
                System.out.println(" Returning success for security (don't reveal email existence)");
                
                return SimpleSuccessResponse.success(
                    "If an account with this email exists and is not yet verified, " +
                    "a new verification email has been sent."
                );
            }
            
      
            if (user.isEmailVerified()) {
                System.out.println(" User email already verified: " + user.getEmail().getValue());
                
                return SimpleSuccessResponse.success(
                    "This email address is already verified. You can log in to your account."
                );
            }
            

            user.regenerateVerificationToken();
            
            System.out.println(" Generated new verification token for: " + user.getEmail().getValue());
            
         
            userRepository.save(user);
            
          
            emailService.sendVerificationEmail(
                user.getEmail().getValue(),
                user.getEmailVerificationToken()
            );
            
            System.out.println(" New verification email sent to: " + user.getEmail().getValue());
            
           
            return SimpleSuccessResponse.success(
                "A new verification email has been sent to your email address. " +
                "Please check your inbox and click the verification link. " +
                "The link will expire in 24 hours."
            );
            
        } catch (Exception e) {
            System.out.println(" Error in resend verification email: " + e.getMessage());
            e.printStackTrace();
            
         
            return SimpleSuccessResponse.success(
                "If an account with this email exists and is not yet verified, " +
                "a new verification email has been sent."
            );
        }
    }
}