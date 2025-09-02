package com.agileforge.application.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;


public class ResendVerificationEmailRequest {
    
    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;
    

    public ResendVerificationEmailRequest() {}
    
    public ResendVerificationEmailRequest(String email) {
        this.email = email;
    }
    

    public String getEmail() { 
        return email; 
    }
    
    public void setEmail(String email) { 
        this.email = email; 
    }
    

    @Override
    public String toString() {
        return "ResendVerificationEmailRequest{" +
                "email='" + (email != null ? email.replaceAll("(.).*@", "$1***@") : "null") + '\'' +
                '}';
    }
}