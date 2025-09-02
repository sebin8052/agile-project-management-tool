package com.agileforge.domain.entities;

import com.agileforge.domain.valueobjects.Email;
import com.agileforge.domain.valueobjects.Password;
import com.agileforge.domain.enums.SystemRole;
import com.agileforge.domain.enums.AuthProvider;
import com.agileforge.domain.exceptions.EmailNotVerifiedException;
import com.agileforge.domain.exceptions.AccountInactiveException;
import com.agileforge.domain.exceptions.InvalidTokenException;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.UUID;


public class User {

    private Long id;
    

    private Email email;
    private Password password;          
    private String encodedPassword;      
    

    private String name;
    private String avatarUrl;
    

    private SystemRole role;
    private AuthProvider authProvider;
    

    private boolean emailVerified;
    private String emailVerificationToken;
    private LocalDateTime emailVerificationTokenExpiry;  
    

    private String passwordResetToken;
    private LocalDateTime passwordResetExpires;
    

    private LocalDateTime lastLogin;
    private boolean isActive;
    

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;


    public User() {}

    public User(Email email, Password password, String name, AuthProvider authProvider) {

        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("User name cannot be empty");
        }
        

        this.email = email;
        this.password = password; 

        this.name = name.trim();
        this.authProvider = authProvider != null ? authProvider : AuthProvider.LOCAL;
        

        this.role = SystemRole.USER;
        this.emailVerified = false;
        this.isActive = true;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        

        this.generateEmailVerificationToken();
    }
    

    public void setEncodedPassword(String encodedPassword) {
        if (encodedPassword == null || encodedPassword.trim().isEmpty()) {
            throw new IllegalArgumentException("Encoded password cannot be null or empty");
        }
        this.encodedPassword = encodedPassword;
        this.updatedAt = LocalDateTime.now();
    }
    

    public String getEncodedPassword() {
        return encodedPassword;
    }
    

    public void generateEmailVerificationToken() {
        this.emailVerificationToken = UUID.randomUUID().toString();
        this.emailVerificationTokenExpiry = LocalDateTime.now().plusHours(24); 
        this.updatedAt = LocalDateTime.now();
        
        System.out.println(" Generated new email verification token for " + this.email.getValue());
        System.out.println(" Token expires at: " + this.emailVerificationTokenExpiry);
    }
    

    public void verifyEmail(String token) {

        if (this.emailVerificationToken == null) {
            throw new InvalidTokenException("No verification token found. Please request a new verification email.");
        }
        

        if (!Objects.equals(this.emailVerificationToken, token)) {
            throw new InvalidTokenException("Invalid verification token. Please check your email link.");
        }
        

        if (this.emailVerificationTokenExpiry == null || 
            LocalDateTime.now().isAfter(this.emailVerificationTokenExpiry)) {
            

            this.emailVerificationToken = null;
            this.emailVerificationTokenExpiry = null;
            this.updatedAt = LocalDateTime.now();
            
            throw new InvalidTokenException("Verification token has expired. Please request a new verification email.");
        }
        

        this.emailVerified = true;
        this.emailVerificationToken = null;           
        this.emailVerificationTokenExpiry = null;    
        this.updatedAt = LocalDateTime.now();
        
        System.out.println(" Email verified successfully for " + this.email.getValue());
    }
    

    public boolean isVerificationTokenValid(String token) {
        return this.emailVerificationToken != null &&
               Objects.equals(this.emailVerificationToken, token) &&
               this.emailVerificationTokenExpiry != null &&
               LocalDateTime.now().isBefore(this.emailVerificationTokenExpiry);
    }
    

    public LocalDateTime getVerificationTokenExpiry() {
        return this.emailVerificationTokenExpiry;
    }
    

    public void regenerateVerificationToken() {
        if (this.emailVerified) {
            throw new IllegalStateException("Email is already verified. Cannot regenerate token.");
        }
        
        generateEmailVerificationToken();
        System.out.println(" Regenerated verification token for " + this.email.getValue());
    }
    

    public boolean clearExpiredVerificationToken() {
        if (this.emailVerificationToken != null && 
            this.emailVerificationTokenExpiry != null &&
            LocalDateTime.now().isAfter(this.emailVerificationTokenExpiry)) {
            
            this.emailVerificationToken = null;
            this.emailVerificationTokenExpiry = null;
            this.updatedAt = LocalDateTime.now();
            
            System.out.println(" Cleared expired verification token for " + this.email.getValue());
            return true;
        }
        return false;
    }
    

    public void requestPasswordReset() {
        this.passwordResetToken = UUID.randomUUID().toString();
        this.passwordResetExpires = LocalDateTime.now().plusHours(1); 
        this.updatedAt = LocalDateTime.now();
    }

    public void resetPassword(String resetToken, Password newPassword, String newEncodedPassword) {

        if (!Objects.equals(this.passwordResetToken, resetToken)) {
            throw new InvalidTokenException("Invalid password reset token");
        }
        
        if (LocalDateTime.now().isAfter(this.passwordResetExpires)) {
            throw new InvalidTokenException("Password reset token has expired");
        }
        

        this.password = newPassword;
        this.encodedPassword = newEncodedPassword;
        

        this.passwordResetToken = null;
        this.passwordResetExpires = null;
        this.updatedAt = LocalDateTime.now();
    }
    

    public void attemptLogin() {
        if (!this.isActive) {
            throw new AccountInactiveException("Account is deactivated");
        }
        
        if (!this.emailVerified && this.authProvider.needsManualEmailVerification()) {
            throw new EmailNotVerifiedException("Email address must be verified before login");
        }
        
        this.lastLogin = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    

    
    public Long getId() { return id; }
    public Email getEmail() { return email; }
    public Password getPassword() { return password; }
    public String getName() { return name; }
    public String getAvatarUrl() { return avatarUrl; }
    public SystemRole getRole() { return role; }
    public AuthProvider getAuthProvider() { return authProvider; }
    public boolean isEmailVerified() { return emailVerified; }
    public String getEmailVerificationToken() { return emailVerificationToken; }
    public String getPasswordResetToken() { return passwordResetToken; }
    public LocalDateTime getPasswordResetExpires() { return passwordResetExpires; }
    public LocalDateTime getLastLogin() { return lastLogin; }
    public boolean isActive() { return isActive; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    

    public void setId(Long id) { this.id = id; }
    public void setEmail(Email email) { this.email = email; }
    public void setPassword(Password password) { this.password = password; }
    public void setName(String name) { this.name = name; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }
    public void setRole(SystemRole role) { this.role = role; }
    public void setAuthProvider(AuthProvider authProvider) { this.authProvider = authProvider; }
    public void setEmailVerified(boolean emailVerified) { this.emailVerified = emailVerified; }
    public void setEmailVerificationToken(String emailVerificationToken) { 
        this.emailVerificationToken = emailVerificationToken; 
    }
    public void setEmailVerificationTokenExpiry(LocalDateTime emailVerificationTokenExpiry) {
        this.emailVerificationTokenExpiry = emailVerificationTokenExpiry;
    }
    public void setPasswordResetToken(String passwordResetToken) { 
        this.passwordResetToken = passwordResetToken; 
    }
    public void setPasswordResetExpires(LocalDateTime passwordResetExpires) { 
        this.passwordResetExpires = passwordResetExpires; 
    }
    public void setLastLogin(LocalDateTime lastLogin) { this.lastLogin = lastLogin; }
    public void setActive(boolean active) { this.isActive = active; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}