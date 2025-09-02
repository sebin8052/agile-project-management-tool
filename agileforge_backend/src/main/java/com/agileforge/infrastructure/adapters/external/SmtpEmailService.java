package com.agileforge.infrastructure.adapters.external;

import com.agileforge.application.ports.services.EmailService;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.mail.MailAuthenticationException;
import org.springframework.mail.MailSendException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;

import jakarta.annotation.PostConstruct;


@Service
@ConditionalOnProperty(name = "spring.mail.enabled", havingValue = "true")
public class SmtpEmailService implements EmailService {
    

    private final JavaMailSender mailSender;
    

    @Value("${app.email.from:noreply@agileforge.com}")
    private String fromEmail;
    
    @Value("${app.email.from-name:AgileForge}")
    private String fromName;
    
    @Value("${app.frontend.url:http://localhost:5173}")
    private String frontendUrl;
    

    public SmtpEmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
        System.out.println("📨 SmtpEmailService initialized - Email sending enabled");
    }
    

    @PostConstruct
    public void validateConfiguration() {

        

        if (fromEmail == null || fromEmail.equals("null")) {
            System.err.println(" CRITICAL: fromEmail is null! Check your application.yml app.email.from property");
            fromEmail = "noreply@agileforge.com"; // Fallback value
            System.out.println(" Using fallback email: " + fromEmail);
        }
        
        if (frontendUrl == null || frontendUrl.equals("null")) {
            System.err.println(" CRITICAL: frontendUrl is null! Check your application.yml app.frontend.url property");
            frontendUrl = "http://localhost:5173"; // Fallback value
            System.out.println(" Using fallback URL: " + frontendUrl);
        }
        
        System.out.println(" Email configuration validation complete");
        System.out.println(" Final From Email: " + fromEmail);
        System.out.println(" Final Frontend URL: " + frontendUrl);
    }
    

    
    
    @Override
    public void sendVerificationEmail(String email, String token) {
        try {

            

            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(fromEmail);
            message.setTo(email);
            message.setSubject("Verify Your Email - AgileForge");
            
            String verificationUrl = frontendUrl + "/verify-email?token=" + token;
            String textContent = String.format("""
                Welcome to AgileForge!
                
                Please verify your email address by clicking the link below:
                
                %s
                
                This link will expire in 24 hours for security.
                
                If you didn't create this account, please ignore this email.
                
                Best regards,
                The AgileForge Team
                """, verificationUrl);
            
            message.setText(textContent);
            
            System.out.println(" Sending email via SMTP...");
            mailSender.send(message);
            System.out.println(" Email sent successfully!");
            
        } catch (MailAuthenticationException e) {
            System.err.println(" SMTP Authentication failed!");
            System.err.println(" Issue: Invalid Gmail credentials or app password");
            System.err.println(" Solution: Check Gmail app password in .env file");
            System.err.println(" Full error: " + e.getMessage());
            throw new RuntimeException("Email authentication failed - check Gmail settings: " + e.getMessage(), e);
            
        } catch (MailSendException e) {
            System.err.println(" SMTP Send failed!");
            System.err.println(" Issue: Network or SMTP server problem");
            System.err.println(" Solution: Check internet connection and SMTP settings");
            System.err.println(" Error details: " + e.getMessage());
            throw new RuntimeException("Email send failed: " + e.getMessage(), e);
            
        } catch (Exception e) {
            System.err.println(" Unexpected email error: " + e.getClass().getSimpleName());
            System.err.println(" Error: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Email failed: " + e.getMessage(), e);
        }
    }
    

    @Override
    public void sendPasswordResetEmail(String email, String token) {
        try {
            System.out.println(" Attempting to send password reset email to: " + email);
            

            if (fromEmail == null || frontendUrl == null) {
                throw new IllegalStateException("Email configuration is not properly initialized. fromEmail=" + fromEmail + ", frontendUrl=" + frontendUrl);
            }
            

            SimpleMailMessage message = new SimpleMailMessage();
            

            message.setFrom(fromEmail);
            message.setTo(email);
            message.setSubject("Reset Your Password - AgileForge");
            

            String resetUrl = frontendUrl + "/reset-password?token=" + token;
            

            String textContent = String.format("""
                Password Reset Request
                
                We received a request to reset your AgileForge account password.
                
                Click the link below to reset your password:
                
                %s
                
                This link will expire in 1 hour for security.
                
                If you didn't request this password reset, please ignore this email.
                
                Best regards,
                The AgileForge Team
                """, resetUrl);
            
            message.setText(textContent);
            
  
            mailSender.send(message);
            
            System.out.println(" Password reset email sent successfully to: " + email);
            
        } catch (Exception e) {
            System.err.println(" Failed to send password reset email: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to send password reset email: " + e.getMessage(), e);
        }
    }
}