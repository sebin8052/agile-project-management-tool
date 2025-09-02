package com.agileforge.application.ports.services;


public interface EmailService {
    
    
    void sendVerificationEmail(String email, String token);
    
   
    void sendPasswordResetEmail(String email, String token);
    

}