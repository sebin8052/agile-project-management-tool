package com.agileforge.infrastructure.adapters.security;

import org.springframework.stereotype.Component;
import java.security.SecureRandom;
import java.util.Base64;

/**
 * 🛡️ SECURITY UTILITIES
 * 
 * Additional security utilities for token generation, 
 * secure random values, and other security operations.
 */
@Component
public class SecurityUtils {
    
    private final SecureRandom secureRandom = new SecureRandom();
    
    /**
     * 🎲 GENERATE SECURE TOKEN - Create cryptographically secure random token
     * 
     * @param length - Desired token length in bytes
     * @return Base64 encoded secure random token
     */
    public String generateSecureToken(int length) {
        byte[] token = new byte[length];
        secureRandom.nextBytes(token);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(token);
    }
    
    /**
     * 🎲 GENERATE EMAIL VERIFICATION TOKEN - Specific token for email verification
     * 
     * @return Secure token suitable for email verification links
     */
    public String generateEmailVerificationToken() {
        return generateSecureToken(32); // 32 bytes = 256 bits of entropy
    }
    
    /**
     * 🎲 GENERATE PASSWORD RESET TOKEN - Specific token for password reset
     * 
     * @return Secure token suitable for password reset links
     */
    public String generatePasswordResetToken() {
        return generateSecureToken(32); // 32 bytes = 256 bits of entropy
    }
    
    /**
     * 🛡️ CONSTANT TIME STRING COMPARISON - Prevents timing attacks
     * 
     * Use this for comparing security-sensitive strings like tokens.
     * 
     * @param a - First string
     * @param b - Second string
     * @return true if strings are equal, false otherwise
     */
    public boolean constantTimeEquals(String a, String b) {
        if (a == null || b == null) {
            return a == b;
        }
        
        if (a.length() != b.length()) {
            return false;
        }
        
        int result = 0;
        for (int i = 0; i < a.length(); i++) {
            result |= a.charAt(i) ^ b.charAt(i);
        }
        
        return result == 0;
    }
}
