package com.agileforge.application.ports.services;


public class GoogleUserInfo {
    private String email;
    private String name;
    private String googleId;
    private String pictureUrl;
    private boolean emailVerified;
    

    public GoogleUserInfo() {}
    
    public GoogleUserInfo(String email, String name, String googleId, 
                         String pictureUrl, boolean emailVerified) {
        this.email = email;
        this.name = name;
        this.googleId = googleId;
        this.pictureUrl = pictureUrl;
        this.emailVerified = emailVerified;
    }
    

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getGoogleId() { return googleId; }
    public void setGoogleId(String googleId) { this.googleId = googleId; }
    
    public String getPictureUrl() { return pictureUrl; }
    public void setPictureUrl(String pictureUrl) { this.pictureUrl = pictureUrl; }
    
    public boolean isEmailVerified() { return emailVerified; }
    public void setEmailVerified(boolean emailVerified) { this.emailVerified = emailVerified; }
}