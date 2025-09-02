
package com.agileforge.infrastructure.adapters.persistence.entities;

import jakarta.persistence.*;
import java.time.LocalDateTime;


@Entity
@Table(name = "refresh_tokens")
public class RefreshTokenJpaEntity {
    

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    

    @Column(name = "token", unique = true, nullable = false, length = 255)
    private String token;
    

    @Column(name = "user_id", nullable = false)
    private Long userId;
    

    @Column(name = "expiry_date", nullable = false)
    private LocalDateTime expiryDate;
    

    @Column(name = "is_revoked", nullable = false)
    private boolean isRevoked = false;
    
    @Column(name = "is_used", nullable = false)
    private boolean isUsed = false;
    

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "last_used_at")
    private LocalDateTime lastUsedAt;
    
    @Column(name = "revoked_at")
    private LocalDateTime revokedAt;
    

    public RefreshTokenJpaEntity() {
        this.createdAt = LocalDateTime.now();
    }
    
    public RefreshTokenJpaEntity(String token, Long userId, LocalDateTime expiryDate) {
        this();
        this.token = token;
        this.userId = userId;
        this.expiryDate = expiryDate;
    }
    

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public LocalDateTime getExpiryDate() { return expiryDate; }
    public void setExpiryDate(LocalDateTime expiryDate) { this.expiryDate = expiryDate; }
    
    public boolean isRevoked() { return isRevoked; }
    public void setRevoked(boolean revoked) { this.isRevoked = revoked; }
    
    public boolean isUsed() { return isUsed; }
    public void setUsed(boolean used) { this.isUsed = used; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getLastUsedAt() { return lastUsedAt; }
    public void setLastUsedAt(LocalDateTime lastUsedAt) { this.lastUsedAt = lastUsedAt; }
    
    public LocalDateTime getRevokedAt() { return revokedAt; }
    public void setRevokedAt(LocalDateTime revokedAt) { this.revokedAt = revokedAt; }
}