package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.RefreshTokenRequest;
import com.agileforge.application.dto.responses.SimpleSuccessResponse;
import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;


public class LogoutUserUseCase {
    
  
    private final RefreshTokenRepositoryPort refreshTokenRepository;
    

    public LogoutUserUseCase(RefreshTokenRepositoryPort refreshTokenRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
    }

    public SimpleSuccessResponse execute(RefreshTokenRequest request) {
        
        try {
           
            refreshTokenRepository.findByToken(request.getRefreshToken())
                .ifPresent(token -> {
                    token.revoke("User logout");
                    refreshTokenRepository.save(token);
                });
        } catch (Exception e) {
          
            System.err.println("Error during logout: " + e.getMessage());
        }
        
       
        return SimpleSuccessResponse.success("Logged out successfully");
    }
}