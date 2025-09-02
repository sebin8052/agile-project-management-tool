package com.agileforge.infrastructure.configuration;

import com.agileforge.application.usecases.auth.*;
import com.agileforge.application.usecases.workspace.CreateWorkspaceUseCase;
import com.agileforge.application.usecases.workspace.GetUserWorkspacesUseCase;
import com.agileforge.application.ports.repositories.*;
import com.agileforge.application.ports.services.*;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;


@Configuration
public class BeanConfiguration {
    
    
    @Bean
    public RegisterUserUseCase registerUserUseCase(
            UserRepositoryPort userRepository,
            EmailService emailService,
            PasswordEncoder passwordEncoder) {
        
        return new RegisterUserUseCase(userRepository, emailService, passwordEncoder);
    }
    
    
    @Bean
    public LoginUserUseCase loginUserUseCase(
            UserRepositoryPort userRepository,
            RefreshTokenRepositoryPort refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            JwtTokenService jwtTokenService) {
        
        return new LoginUserUseCase(userRepository, refreshTokenRepository, 
                                   passwordEncoder, jwtTokenService);
    }
    
   
    @Bean
    public VerifyEmailUseCase verifyEmailUseCase(
            UserRepositoryPort userRepository,
            EmailService emailService) {
        
        return new VerifyEmailUseCase(userRepository, emailService);
    }
    
   
    @Bean
    public ForgotPasswordUseCase forgotPasswordUseCase(
            UserRepositoryPort userRepository,
            EmailService emailService) {
        
        return new ForgotPasswordUseCase(userRepository, emailService);
    }
    
    
    @Bean
    public ResetPasswordUseCase resetPasswordUseCase(
            UserRepositoryPort userRepository,
            RefreshTokenRepositoryPort refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            EmailService emailService) {
        
        return new ResetPasswordUseCase(userRepository, refreshTokenRepository,
                                       passwordEncoder, emailService);
    }
    
   
    @Bean
    public RefreshTokenUseCase refreshTokenUseCase(
            UserRepositoryPort userRepository,
            RefreshTokenRepositoryPort refreshTokenRepository,
            JwtTokenService jwtTokenService) {
        
        return new RefreshTokenUseCase(userRepository, refreshTokenRepository, jwtTokenService);
    }
    
    
    @Bean
    public LogoutUserUseCase logoutUserUseCase(
            RefreshTokenRepositoryPort refreshTokenRepository) {
        
       
    	return new LogoutUserUseCase(refreshTokenRepository);
    }
    
    @Bean
    public GoogleAuthUseCase googleAuthUseCase(
            UserRepositoryPort userRepository,
            RefreshTokenRepositoryPort refreshTokenRepository,
            GoogleTokenVerifier googleTokenVerifier,
            JwtTokenService jwtTokenService,PasswordEncoder  passwordEncoder) {
        
        return new GoogleAuthUseCase(userRepository, refreshTokenRepository,
                                    googleTokenVerifier, jwtTokenService,passwordEncoder);
    }
    
    
    @Bean
    public ResendVerificationEmailUseCase resendVerificationEmailUseCase(
            UserRepositoryPort userRepository,
            EmailService emailService) {
        return new ResendVerificationEmailUseCase(userRepository, emailService);
    }
    
    

    @Bean
    public CreateWorkspaceUseCase createWorkspaceUseCase(
            WorkspaceRepositoryPort workspaceRepository,
            UserRepositoryPort userRepository) {
        
        return new CreateWorkspaceUseCase(workspaceRepository, userRepository);
    }
    @Bean
    public GetUserWorkspacesUseCase getUserWorkspacesUseCase(
            WorkspaceRepositoryPort workspaceRepository,
            UserRepositoryPort userRepository) {
        
        return new GetUserWorkspacesUseCase(workspaceRepository, userRepository);
    }
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    /*
     * ?? FUTURE WORKSPACE USE CASES can be added here:
     * 
     * @Bean
     * public GetUserWorkspacesUseCase getUserWorkspacesUseCase(...) { ... }
     * 
     * @Bean  
     * public UpdateWorkspaceUseCase updateWorkspaceUseCase(...) { ... }
     * 
     * @Bean
     * public DeleteWorkspaceUseCase deleteWorkspaceUseCase(...) { ... }
     * 
     * @Bean
     * public InviteMemberUseCase inviteMemberUseCase(...) { ... }
     */
}