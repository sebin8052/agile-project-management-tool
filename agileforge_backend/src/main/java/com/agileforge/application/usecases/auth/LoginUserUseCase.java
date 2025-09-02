package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.LoginUserRequest;
import com.agileforge.application.dto.responses.LoginResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;
import com.agileforge.application.ports.services.PasswordEncoder;
import com.agileforge.application.ports.services.JwtTokenService;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.entities.RefreshToken;
import com.agileforge.domain.valueobjects.Email;



public class LoginUserUseCase {
    

    private final UserRepositoryPort userRepository;
    private final RefreshTokenRepositoryPort refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenService jwtTokenService;
    

    public LoginUserUseCase(UserRepositoryPort userRepository,
                           RefreshTokenRepositoryPort refreshTokenRepository,
                           PasswordEncoder passwordEncoder,
                           JwtTokenService jwtTokenService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenService = jwtTokenService;
    }
    

    public LoginResponse execute(LoginUserRequest request) {
        

        Email email = new Email(request.getEmail()); 
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Invalid email or password")); 
        

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword().getValue())) {
            throw new RuntimeException("Invalid email or password"); 
        }
        

        user.attemptLogin(); 
        
        
        
        

        String accessToken = jwtTokenService.generateAccessToken(
            user.getEmail().getValue(),
            user.getRole().name()
        );
        String refreshTokenValue = jwtTokenService.generateRefreshToken();
        

        RefreshToken refreshToken = RefreshToken.generateForUser(
            user.getId(), 
            30 // 30 days expiry
        );
        refreshTokenRepository.save(refreshToken);
        

        userRepository.save(user);
        

        LoginResponse response = new LoginResponse(
            accessToken,
            refreshTokenValue,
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