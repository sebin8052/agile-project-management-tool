package com.agileforge.application.usecases.auth;

import com.agileforge.application.dto.requests.GoogleAuthRequest;
import com.agileforge.application.dto.responses.LoginResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;
import com.agileforge.application.ports.services.GoogleTokenVerifier;
import com.agileforge.application.ports.services.GoogleUserInfo;
import com.agileforge.application.ports.services.JwtTokenService;
import com.agileforge.application.ports.services.PasswordEncoder;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.entities.RefreshToken;
import com.agileforge.domain.valueobjects.Email;
import com.agileforge.domain.valueobjects.Password;
import com.agileforge.domain.enums.AuthProvider;


public class GoogleAuthUseCase {
    

    private final UserRepositoryPort userRepository;
    private final RefreshTokenRepositoryPort refreshTokenRepository;
    private final GoogleTokenVerifier googleTokenVerifier;
    private final JwtTokenService jwtTokenService;
    private final PasswordEncoder passwordEncoder;
    

    public GoogleAuthUseCase(UserRepositoryPort userRepository,
                            RefreshTokenRepositoryPort refreshTokenRepository,
                            GoogleTokenVerifier googleTokenVerifier,
                            JwtTokenService jwtTokenService,PasswordEncoder  passwordEncoder) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.googleTokenVerifier = googleTokenVerifier;
        this.jwtTokenService = jwtTokenService;
        this.passwordEncoder=passwordEncoder;
    }
    

 public LoginResponse execute(GoogleAuthRequest request) {
        

        GoogleUserInfo googleUserInfo = googleTokenVerifier.verifyToken(request.getIdToken());
        

        Email email = new Email(googleUserInfo.getEmail());
        

        User user = userRepository.findByEmail(email)
            .orElseGet(() -> createGoogleUser(googleUserInfo, email));
        

        updateUserFromGoogle(user, googleUserInfo);
        

        if (!user.isActive()) {
            throw new RuntimeException("Account has been deactivated");
        }
        

        user.attemptLogin(); 
        userRepository.save(user);
        
 
        String accessToken = jwtTokenService.generateAccessToken(
            user.getEmail().getValue(),
            user.getRole().name()
        );
        String refreshTokenValue = jwtTokenService.generateRefreshToken();
        

        RefreshToken refreshToken = new RefreshToken(
            refreshTokenValue,
            user.getId(),
            java.time.LocalDateTime.now().plusDays(30)
        );
        refreshTokenRepository.save(refreshToken);
        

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
    

    private User createGoogleUser(GoogleUserInfo googleUserInfo, Email email) {
        

        String dummyPasswordText = "GoogleOAuth2024!" + System.currentTimeMillis();
        String encodedPassword = passwordEncoder.encode(dummyPasswordText);
        Password dummyPassword = Password.fromEncoded(encodedPassword);
        

        User user = new User(
            email,
            dummyPassword,
            googleUserInfo.getName(),
            AuthProvider.GOOGLE 
        );
        
        
        user.setEncodedPassword(encodedPassword);
        
      
        user.setEmailVerified(true);  
        user.setEmailVerificationToken(null);  
        user.setEmailVerificationTokenExpiry(null); 
        

        user.setAvatarUrl(googleUserInfo.getPictureUrl());
        
 
        User savedUser = userRepository.save(user);
        
        return savedUser;
    }
    

    private void updateUserFromGoogle(User user, GoogleUserInfo googleUserInfo) {
        boolean updated = false;
        
    
        if (googleUserInfo.getPictureUrl() != null && 
            !googleUserInfo.getPictureUrl().equals(user.getAvatarUrl())) {
            user.setAvatarUrl(googleUserInfo.getPictureUrl());
            updated = true;
        }
        
       
        if (googleUserInfo.getName() != null && 
            !googleUserInfo.getName().equals(user.getName())) {
            user.setName(googleUserInfo.getName());
            updated = true;
        }
        
    
        if (!user.isEmailVerified()) {
            user.setEmailVerified(true);
            user.setEmailVerificationToken(null);
            user.setEmailVerificationTokenExpiry(null);
            updated = true;
        }
        
    
        if (updated) {
            userRepository.save(user);
        }
    }
}