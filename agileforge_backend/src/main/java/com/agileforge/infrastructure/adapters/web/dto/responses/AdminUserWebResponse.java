
package com.agileforge.infrastructure.adapters.web.dto.responses;

import com.agileforge.domain.enums.SystemRole;
import com.agileforge.domain.enums.AuthProvider;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDateTime;


public class AdminUserWebResponse {
    
    @JsonProperty("id")
    private Long id;
    
    @JsonProperty("name")
    private String name;
    
    @JsonProperty("email")
    private String email;
    
    @JsonProperty("role")
    private SystemRole role;
    
    @JsonProperty("isActive")
    private boolean isActive;
    
    @JsonProperty("isEmailVerified")
    private boolean isEmailVerified;
    
    @JsonProperty("authProvider")
    private AuthProvider authProvider;
    
    @JsonProperty("canBeManaged")
    private boolean canBeManaged;
    
    @JsonProperty("lastLogin")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime lastLogin;
    
    @JsonProperty("createdAt")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss") 
    private LocalDateTime createdAt;
    

    public AdminUserWebResponse() {}
    

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public SystemRole getRole() { return role; }
    public void setRole(SystemRole role) { this.role = role; }
    
    public boolean isActive() { return isActive; }
    public void setActive(boolean active) { isActive = active; }
    
    public boolean isEmailVerified() { return isEmailVerified; }
    public void setEmailVerified(boolean emailVerified) { isEmailVerified = emailVerified; }
    
    public AuthProvider getAuthProvider() { return authProvider; }
    public void setAuthProvider(AuthProvider authProvider) { this.authProvider = authProvider; }
    
    public boolean isCanBeManaged() { return canBeManaged; }
    public void setCanBeManaged(boolean canBeManaged) { this.canBeManaged = canBeManaged; }
    
    public LocalDateTime getLastLogin() { return lastLogin; }
    public void setLastLogin(LocalDateTime lastLogin) { this.lastLogin = lastLogin; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}