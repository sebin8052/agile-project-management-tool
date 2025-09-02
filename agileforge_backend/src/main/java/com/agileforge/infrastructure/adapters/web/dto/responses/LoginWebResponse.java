package com.agileforge.infrastructure.adapters.web.dto.responses;

import com.fasterxml.jackson.annotation.JsonProperty;

public class LoginWebResponse {
    
    @JsonProperty("accessToken")
    private String accessToken;
    
    @JsonProperty("refreshToken")
    private String refreshToken;
    
    @JsonProperty("expiresIn")
    private Long accessTokenExpiresIn;
    
    @JsonProperty("user")
    private UserWebResponse user;
    

    public LoginWebResponse() {}
    

    public String getAccessToken() { return accessToken; }
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
    
    public String getRefreshToken() { return refreshToken; }
    public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }
    
    public Long getAccessTokenExpiresIn() { return accessTokenExpiresIn; }
    public void setAccessTokenExpiresIn(Long accessTokenExpiresIn) { 
        this.accessTokenExpiresIn = accessTokenExpiresIn; 
    }
    
    public UserWebResponse getUser() { return user; }
    public void setUser(UserWebResponse user) { this.user = user; }
}
