package com.agileforge.infrastructure.adapters.security;

import com.agileforge.application.ports.services.JwtTokenService;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;

import java.util.Date;
import java.util.UUID;


@Service
public class JwtTokenServiceImpl implements JwtTokenService {
    
    //  JWT CONFIGURATION - From application.yml
    @Value("${jwt.secret:mySecretKey123456789012345678901234567890123456789012345678901234567890}")
    private String jwtSecret;
    
    @Value("${jwt.access-token-expiration:1800}") // 30 minutes in seconds
    private long accessTokenExpirationSeconds;
    
    @Value("${jwt.refresh-token-expiration:2592000}") // 30 days in seconds  
    private long refreshTokenExpirationSeconds;
    
    @Value("${jwt.issuer:agileforge}")
    private String jwtIssuer;
    

    private SecretKey secretKey;
    

    private SecretKey getSigningKey() {
        if (secretKey == null) {
          
            secretKey = Keys.hmacShaKeyFor(jwtSecret.getBytes());
        }
        return secretKey;
    }
    

    @Override
    public String generateAccessToken(String email, String role) {
        try {
            
            Date expirationDate = new Date(System.currentTimeMillis() + (accessTokenExpirationSeconds * 1000));
            
          
            return Jwts.builder()
                    .setSubject(email)                    
                    .claim("role", role)                  
                    .claim("type", "access")              
                    .setIssuer(jwtIssuer)                
                    .setIssuedAt(new Date())             
                    .setExpiration(expirationDate)       
                    .signWith(getSigningKey())           
                    .compact();                          
                    
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate access token: " + e.getMessage(), e);
        }
    }
    

    @Override
    public String generateRefreshToken() {
        try {
            //  OPTION 1: Simple UUID approach (recommended for refresh tokens)
            // Refresh tokens don't need to contain user data since we store them in database
            return UUID.randomUUID().toString();
            
            //  OPTION 2: JWT approach (if you want JWT refresh tokens)
            /*
            Date expirationDate = new Date(System.currentTimeMillis() + (refreshTokenExpirationSeconds * 1000));
            
            return Jwts.builder()
                    .setSubject("refresh")               // Generic subject for refresh tokens
                    .claim("type", "refresh")            // Token type identifier
                    .setIssuer(jwtIssuer)               // Who issued this token
                    .setIssuedAt(new Date())            // When token was created
                    .setExpiration(expirationDate)      // When token expires
                    .signWith(getSigningKey())          // Sign with secret key
                    .compact();
            */
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate refresh token: " + e.getMessage(), e);
        }
    }
    

    @Override
    public boolean validateAccessToken(String token) {
        try {
           
            Claims claims = Jwts.parser()
                    .setSigningKey(getSigningKey())    
                    .build()
                    .parseClaimsJws(token)              
                    .getBody();
            
           
            String tokenType = claims.get("type", String.class);
            if (!"access".equals(tokenType)) {
                return false; 
            }
            
           
            return true;
            
        } catch (ExpiredJwtException e) {
            System.out.println("Access token expired: " + e.getMessage());
            return false;
        } catch (JwtException e) {
            System.out.println("Invalid access token: " + e.getMessage());
            return false;
        } catch (Exception e) {
            System.out.println(" Unexpected error validating access token: " + e.getMessage());
            return false;
        }
    }
    

    @Override
    public boolean validateRefreshToken(String token) {
        try {

            if (token != null && token.trim().length() > 0) {

                UUID.fromString(token);
                return true;
            }
            

            
            return false;
            
        } catch (Exception e) {
            System.out.println(" Invalid refresh token format: " + e.getMessage());
            return false;
        }
    }
    

    @Override
    public String extractEmailFromToken(String token) {
        try {

            Claims claims = Jwts.parser()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            
            return claims.getSubject(); 
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to extract email from token: " + e.getMessage(), e);
        }
    }
    

    @Override
    public String extractRoleFromToken(String token) {
        try {

            Claims claims = Jwts.parser()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            
            return claims.get("role", String.class); 
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to extract role from token: " + e.getMessage(), e);
        }
    }
    

    @Override
    public long getAccessTokenExpirationTime() {
        return accessTokenExpirationSeconds;
    }
    

    @Override
    public long getRefreshTokenExpirationTime() {
        return refreshTokenExpirationSeconds;
    }
    

    @Override
    public boolean isTokenExpired(String token) {
        try {

            Claims claims = Jwts.parser()
                    .setSigningKey(getSigningKey())
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            
            Date expiration = claims.getExpiration();
            return expiration.before(new Date()); 
            
        } catch (ExpiredJwtException e) {
            return true; 
        } catch (Exception e) {
            return true; 
        }
    }
}