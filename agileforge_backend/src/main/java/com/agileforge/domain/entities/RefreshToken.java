package com.agileforge.domain.entities;

import com.agileforge.domain.exceptions.InvalidTokenException;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.UUID;


public class RefreshToken {
    

    private Long id;
    

    private String token;
    

    private Long userId;
    

    private LocalDateTime expiryDate;
    

    private boolean isRevoked;     
    private boolean isUsed;       
    

    private LocalDateTime createdAt;
    private LocalDateTime lastUsedAt;
    private LocalDateTime revokedAt;
    

    protected RefreshToken() {}
    

    public RefreshToken(String token, Long userId, LocalDateTime expiryDate) {

        if (token == null || token.trim().isEmpty()) {
            throw new IllegalArgumentException("Refresh token value cannot be null or empty");
        }
        if (userId == null) {
            throw new IllegalArgumentException("User ID cannot be null");
        }
        if (expiryDate == null || expiryDate.isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("Expiry date must be in the future");
        }
        

        this.token = token;
        this.userId = userId;
        this.expiryDate = expiryDate;
        

        this.isRevoked = false;
        this.isUsed = false;
        this.createdAt = LocalDateTime.now();
    }
    
   
    

    public boolean isValid() {
        return !isExpired() && !isRevoked && !isUsed;
    }
    

    public boolean isExpired() {
        return LocalDateTime.now().isAfter(expiryDate);
    }
    

    public void markAsUsed() {
        if (!isValid()) {
            throw new InvalidTokenException("Cannot use invalid refresh token");
        }
        
        this.isUsed = true;
        this.lastUsedAt = LocalDateTime.now();
    }
    

    public void revoke(String reason) {
        this.isRevoked = true;
        this.revokedAt = LocalDateTime.now();

    }
    

    public void extendExpiry(LocalDateTime newExpiryDate) {
        if (isRevoked) {
            throw new InvalidTokenException("Cannot extend revoked token");
        }
        if (newExpiryDate == null || newExpiryDate.isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("New expiry date must be in the future");
        }
        
        this.expiryDate = newExpiryDate;
    }
    
    
    

    public long getMinutesUntilExpiry() {
        if (isExpired()) {
            return 0;
        }
        return java.time.Duration.between(LocalDateTime.now(), expiryDate).toMinutes();
    }
    

    public long getAgeInMinutes() {
        return java.time.Duration.between(createdAt, LocalDateTime.now()).toMinutes();
    }
    

    public void validateOwnership(Long requestingUserId) {
        if (!Objects.equals(this.userId, requestingUserId)) {
            throw new InvalidTokenException("Token does not belong to requesting user");
        }
    }
    

    public Long getId() { return id; }
    public String getToken() { return token; }
    public Long getUserId() { return userId; }
    public LocalDateTime getExpiryDate() { return expiryDate; }
    public boolean isRevoked() { return isRevoked; }
    public boolean isUsed() { return isUsed; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getLastUsedAt() { return lastUsedAt; }
    public LocalDateTime getRevokedAt() { return revokedAt; }

    public void setId(Long id) { this.id = id; }
    

    public static RefreshToken generateForUser(Long userId, int expiryDays) {
        String tokenValue = UUID.randomUUID().toString();
        LocalDateTime expiryDate = LocalDateTime.now().plusDays(expiryDays);
        return new RefreshToken(tokenValue, userId, expiryDate);
    }
    
   

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        RefreshToken that = (RefreshToken) obj;

        return Objects.equals(id != null ? id : token, that.id != null ? that.id : that.token);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(id != null ? id : token);
    }
    
    @Override
    public String toString() {
        return String.format("RefreshToken{id=%d, userId=%d, valid=%s, expires=%s}", 
                           id, userId, isValid(), expiryDate);
    }
}