package com.agileforge.application.ports.services;


public interface JwtTokenService {
    

    String generateAccessToken(String email, String role);
    

    String generateRefreshToken();
    

    boolean validateAccessToken(String token);
    

    boolean validateRefreshToken(String token);
    

    String extractEmailFromToken(String token);
    

    String extractRoleFromToken(String token);
    

    long getAccessTokenExpirationTime();
    

    long getRefreshTokenExpirationTime();
    

    boolean isTokenExpired(String token);
}
