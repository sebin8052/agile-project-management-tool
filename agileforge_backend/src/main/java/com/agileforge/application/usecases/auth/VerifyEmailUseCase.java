

package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.VerifyEmailRequest;
import com.agileforge.application.dto.responses.SimpleSuccessResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.services.EmailService;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.exceptions.InvalidTokenException;


public class VerifyEmailUseCase {
    
   
    private final UserRepositoryPort userRepository;
    private final EmailService emailService;
    

    public VerifyEmailUseCase(UserRepositoryPort userRepository,
                             EmailService emailService) {
        this.userRepository = userRepository;
        this.emailService = emailService;
    }
    

    public SimpleSuccessResponse execute(VerifyEmailRequest request) {
        
        System.out.println(" Starting email verification process...");
        System.out.println(" Token received: " + request.getToken());
        
        try {
        
            if (request.getToken() == null || request.getToken().trim().isEmpty()) {
                throw new InvalidTokenException("Verification token is required");
            }
            

            User user = userRepository.findByEmailVerificationToken(request.getToken())
                .orElseThrow(() -> {
                    System.out.println(" No user found with verification token");
                    return new InvalidTokenException("Invalid or expired verification token");
                });
            
            System.out.println(" Found user: " + user.getEmail().getValue());
            
 
            if (user.isEmailVerified()) {
                System.out.println(" Email already verified for user: " + user.getEmail().getValue());
                return SimpleSuccessResponse.success(
                    "Email address is already verified. You can now log in to your account."
                );
            }
            

            boolean wasExpiredTokenCleared = user.clearExpiredVerificationToken();
            if (wasExpiredTokenCleared) {
                userRepository.save(user);
                throw new InvalidTokenException("Verification token has expired. Please request a new verification email.");
            }
            

            user.verifyEmail(request.getToken());
            
            System.out.println(" Email verification successful for: " + user.getEmail().getValue());
            

            userRepository.save(user);
            
            System.out.println(" User saved successfully");
            
     
            return SimpleSuccessResponse.success(
                "Email verified successfully! Welcome to AgileForge. You can now log in to your account."
            );
            
        } catch (InvalidTokenException e) {
           
            System.out.println(" Token validation failed: " + e.getMessage());
            throw new RuntimeException(e.getMessage());
            
        } catch (Exception e) {

            System.out.println("Unexpected error during email verification: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Email verification failed due to an unexpected error. Please try again.");
        }
    }
    

    public SimpleSuccessResponse resendVerificationEmail(String email) {
        try {
            System.out.println("Resending verification email to: " + email);
            
         
            com.agileforge.domain.valueobjects.Email emailVO = 
                new com.agileforge.domain.valueobjects.Email(email);
            
            User user = userRepository.findByEmail(emailVO)
                .orElseThrow(() -> new RuntimeException("No account found with this email address"));
            
           
            if (user.isEmailVerified()) {
                return SimpleSuccessResponse.success(
                    "Your email is already verified. You can log in to your account."
                );
            }
            
           
            user.regenerateVerificationToken();
            
           
            userRepository.save(user);
            
           
            emailService.sendVerificationEmail(
                user.getEmail().getValue(),
                user.getEmailVerificationToken()
            );
            
            System.out.println(" New verification email sent successfully");
            
            return SimpleSuccessResponse.success(
                "A new verification email has been sent. Please check your inbox and click the verification link."
            );
            
        } catch (Exception e) {
            System.out.println(" Failed to resend verification email: " + e.getMessage());
            throw new RuntimeException("Failed to send verification email. Please try again.");
        }
    }
}