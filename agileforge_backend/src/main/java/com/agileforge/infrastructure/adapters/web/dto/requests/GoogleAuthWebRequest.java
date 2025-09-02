package com.agileforge.infrastructure.adapters.web.dto.requests;

import jakarta.validation.constraints.NotBlank;


public class GoogleAuthWebRequest {
    
    @NotBlank(message = "Google ID token is required")
    private String idToken;
    

    public GoogleAuthWebRequest() {}
    

    public String getIdToken() { return idToken; }
    public void setIdToken(String idToken) { this.idToken = idToken; }
}
