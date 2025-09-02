package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.RefreshTokenRequest;
import com.agileforge.application.dto.responses.LoginResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;
import com.agileforge.application.ports.services.JwtTokenService;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.entities.RefreshToken;



public class RefreshTokenUseCase {
    

    private final UserRepositoryPort userRepository;
    private final RefreshTokenRepositoryPort refreshTokenRepository;
    private final JwtTokenService jwtTokenService;
    

    public RefreshTokenUseCase(UserRepositoryPort userRepository,
                              RefreshTokenRepositoryPort refreshTokenRepository,
                              JwtTokenService jwtTokenService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.jwtTokenService = jwtTokenService;
    }
    

    public LoginResponse execute(RefreshTokenRequest request) {
        

        RefreshToken refreshToken = refreshTokenRepository.findByToken(request.getRefreshToken())
            .orElseThrow(() -> new RuntimeException("Invalid refresh token"));
        

        if (!refreshToken.isValid()) {
            throw new RuntimeException("Refresh token is expired or invalid");
        }
        
     
        User user = userRepository.findById(refreshToken.getUserId())
            .orElseThrow(() -> new RuntimeException("User not found for refresh token"));
        
    
        if (!user.isActive()) {
            throw new RuntimeException("User account is deactivated");
        }
        
  
        refreshToken.markAsUsed();
        refreshTokenRepository.save(refreshToken);
        
   
        String newAccessToken = jwtTokenService.generateAccessToken(
            user.getEmail().getValue(),
            user.getRole().name()
        );
        

        String newRefreshTokenValue = jwtTokenService.generateRefreshToken();
        

        RefreshToken newRefreshToken = new RefreshToken(
            newRefreshTokenValue, 
            user.getId(),
            java.time.LocalDateTime.now().plusDays(30) 
        );
        
        refreshTokenRepository.save(newRefreshToken);
        

        LoginResponse response = new LoginResponse(
            newAccessToken,
            newRefreshTokenValue,  
            user.getId(),
            user.getEmail().getValue(),
            user.getName(),
            user.getRole().name(),
            user.isEmailVerified()
        );
        

        response.setAccessTokenExpiresIn(jwtTokenService.getAccessTokenExpirationTime());
        response.setRefreshTokenExpiresIn(jwtTokenService.getRefreshTokenExpirationTime());
        
        return response;
    }
}