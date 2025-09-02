package com.agileforge.infrastructure.adapters.web.dto.requests;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class ForgotPasswordWebRequest {
    
    @NotBlank(message = "Email is required")
    @Email(message = "Please provide a valid email address")
    private String email;
    

    public ForgotPasswordWebRequest() {}
    

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
}