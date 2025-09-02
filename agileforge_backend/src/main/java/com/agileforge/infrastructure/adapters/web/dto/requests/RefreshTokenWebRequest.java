package com.agileforge.infrastructure.adapters.web.dto.requests;

import jakarta.validation.constraints.NotBlank;


public class RefreshTokenWebRequest {
   
   @NotBlank(message = "Refresh token is required")
   private String refreshToken;
   

   public RefreshTokenWebRequest() {}
   

   public String getRefreshToken() { return refreshToken; }
   public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }
}

