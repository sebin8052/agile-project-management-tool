package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.RegisterUserRequest;
import com.agileforge.application.dto.responses.UserResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.services.EmailService;
import com.agileforge.application.ports.services.PasswordEncoder;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import com.agileforge.domain.valueobjects.Password;
import com.agileforge.domain.enums.AuthProvider;


public class RegisterUserUseCase {
    

    private final UserRepositoryPort userRepository;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;
    

    public RegisterUserUseCase(UserRepositoryPort userRepository,
                              EmailService emailService, 
                              PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.emailService = emailService;
        this.passwordEncoder = passwordEncoder;
    }
    

    public UserResponse execute(RegisterUserRequest request) {
        

        validateRegistrationRules(request);
        

        Email email = new Email(request.getEmail());           
        Password password = new Password(request.getPassword()); 
        

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("An account with this email already exists");
        }
        

        String encryptedPassword = passwordEncoder.encode(password.getValue());
        System.out.println("🔒 Password encoded for storage: " + encryptedPassword.substring(0, 10) + "...");
        

        User newUser = new User(email, password, request.getName(), AuthProvider.LOCAL);
        

        newUser.setEncodedPassword(encryptedPassword);
        

        User savedUser = userRepository.save(newUser);
        
  
        if (savedUser.getAuthProvider().needsManualEmailVerification()) {
            emailService.sendVerificationEmail(
                savedUser.getEmail().getValue(),
                savedUser.getEmailVerificationToken()
            );
        }
        
    
        return new UserResponse(
            savedUser.getId(),
            savedUser.getEmail().getValue(),
            savedUser.getName(),
            savedUser.getRole().name(),
            savedUser.isEmailVerified()
        );
    }
    

    private void validateRegistrationRules(RegisterUserRequest request) {
        

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new RuntimeException("Password confirmation does not match");
        }
        

        if (!request.getAcceptTerms()) {
            throw new RuntimeException("You must accept the terms and conditions to register");
        }
        

        if (request.getName() == null || request.getName().trim().isEmpty()) {
            throw new RuntimeException("Name is required");
        }
    }
}