package com.agileforge.infrastructure.adapters.security;

import com.agileforge.application.ports.services.PasswordEncoder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class BCryptPasswordEncoderImpl implements PasswordEncoder {
    
    
    private final BCryptPasswordEncoder bcryptEncoder;
    

    public BCryptPasswordEncoderImpl() {

        this.bcryptEncoder = new BCryptPasswordEncoder(12);
    }
    

    @Override
    public String encode(String rawPassword) {
        try {

            if (rawPassword == null || rawPassword.isEmpty()) {
                throw new IllegalArgumentException("Password cannot be null or empty");
            }
            

            String encodedPassword = bcryptEncoder.encode(rawPassword);
            
            System.out.println(" Password encoded successfully (length: " + encodedPassword.length() + ")");
            return encodedPassword;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to encode password: " + e.getMessage(), e);
        }
    }
    

    @Override
    public boolean matches(String rawPassword, String encodedPassword) {
        try {

            if (rawPassword == null || encodedPassword == null) {
                return false;
            }
            

            boolean matches = bcryptEncoder.matches(rawPassword, encodedPassword);
            
            System.out.println(" Password verification: " + (matches ? "SUCCESS" : "FAILED"));
            return matches;
            
        } catch (Exception e) {
            System.err.println(" Error during password verification: " + e.getMessage());
            return false; 
        }
    }
    

    @Override
    public boolean upgradeEncoding(String encodedPassword) {
        try {

            if (encodedPassword == null || encodedPassword.isEmpty()) {
                return true;
            }
            
            
            boolean needsUpgrade = bcryptEncoder.upgradeEncoding(encodedPassword);
            
            if (needsUpgrade) {
                System.out.println(" Password encoding upgrade recommended");
            }
            
            return needsUpgrade;
            
        } catch (Exception e) {
            System.err.println(" Error checking password upgrade: " + e.getMessage());
            return true; 
        }
    }
}