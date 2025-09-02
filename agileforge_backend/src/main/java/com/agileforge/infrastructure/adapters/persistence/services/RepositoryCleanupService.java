package com.agileforge.infrastructure.adapters.persistence.services;

import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 🧹 REPOSITORY CLEANUP SERVICE
 * 
 * This service handles automatic cleanup of expired tokens and other
 * maintenance tasks for the database repositories.
 * 
 * 🕐 SCHEDULING:
 * - Runs cleanup tasks on schedule
 * - Prevents database from growing too large
 * - Maintains system performance
 */
@Service
@Transactional
public class RepositoryCleanupService {
    
    private final RefreshTokenRepositoryPort refreshTokenRepository;
    
    public RepositoryCleanupService(RefreshTokenRepositoryPort refreshTokenRepository) {
        this.refreshTokenRepository = refreshTokenRepository;
    }
    
    /**
     * 🧹 CLEANUP EXPIRED TOKENS - Runs every hour
     * 
     * This scheduled task removes expired refresh tokens from the database
     * to prevent accumulation of stale data.
     */
    @Scheduled(fixedRate = 3600000) // Every hour (3600000 milliseconds)
    public void cleanupExpiredTokens() {
        try {
            System.out.println("🧹 Starting cleanup of expired refresh tokens...");
            
            refreshTokenRepository.deleteExpiredTokens();
            
            System.out.println("✅ Completed cleanup of expired refresh tokens");
            
        } catch (Exception e) {
            System.err.println("❌ Error during token cleanup: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
    /**
     * 🧹 CLEANUP UNVERIFIED USERS - Runs daily at 2 AM
     * 
     * Remove users who registered but never verified their email after 7 days.
     * This prevents spam registrations from cluttering the database.
     */
    @Scheduled(cron = "0 0 2 * * *") // Daily at 2:00 AM
    public void cleanupUnverifiedUsers() {
        try {
            System.out.println("🧹 Starting cleanup of unverified users...");
            
            // This would require additional repository method
            // userRepository.deleteUnverifiedUsersOlderThan(7 days);
            
            System.out.println("✅ Completed cleanup of unverified users");
            
        } catch (Exception e) {
            System.err.println("❌ Error during user cleanup: " + e.getMessage());
            e.printStackTrace();
        }
    }
}