package com.agileforge.application.dto.requests;


public class VerifyEmailRequest {
    private String token; 
    

    public VerifyEmailRequest() {}
    
    public VerifyEmailRequest(String token) {
        this.token = token;
    }
    

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }
}