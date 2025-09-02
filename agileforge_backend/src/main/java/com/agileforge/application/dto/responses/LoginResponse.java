package com.agileforge.application.dto.responses;


public class LoginResponse {

    private String accessToken;     
    private String refreshToken;     
    

    private Long accessTokenExpiresIn;  
    private Long refreshTokenExpiresIn; 
    

    private Long userId;          
    private String email;         
    private String name;           
    private String role;            
    
    private boolean emailVerified;
    

    public LoginResponse() {}
    
    public LoginResponse(String accessToken, String refreshToken, Long userId, 
                        String email, String name, String role,boolean emailVerified) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.userId = userId;
        this.email = email;
        this.name = name;
        this.role = role;
        this.emailVerified=emailVerified;
    }
    

    public String getAccessToken() { return accessToken; }
    public void setAccessToken(String accessToken) { this.accessToken = accessToken; }
    
    public String getRefreshToken() { return refreshToken; }
    public void setRefreshToken(String refreshToken) { this.refreshToken = refreshToken; }
    
    public Long getAccessTokenExpiresIn() { return accessTokenExpiresIn; }
    public void setAccessTokenExpiresIn(Long accessTokenExpiresIn) { 
        this.accessTokenExpiresIn = accessTokenExpiresIn; 
    }
    
    public Long getRefreshTokenExpiresIn() { return refreshTokenExpiresIn; }
    public void setRefreshTokenExpiresIn(Long refreshTokenExpiresIn) { 
        this.refreshTokenExpiresIn = refreshTokenExpiresIn; 
    }
    
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

	public boolean isEmailVerified() {
		return emailVerified;
	}

	public void setEmailVerified(boolean emailVerified) {
		this.emailVerified = emailVerified;
	}
    
    
   
}
