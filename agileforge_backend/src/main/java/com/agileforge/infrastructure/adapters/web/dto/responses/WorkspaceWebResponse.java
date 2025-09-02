package com.agileforge.infrastructure.adapters.web.dto.responses;

import java.time.LocalDateTime;


public class WorkspaceWebResponse {
    

    private Long id;                   
    private String name;              
    private String description;      
    private String type;               
    private Long ownerId;             
    

    private boolean isActive;          
    private String settings;            
    private LocalDateTime createdAt;   
    private LocalDateTime updatedAt;    
    

    public WorkspaceWebResponse() {}
    

    public WorkspaceWebResponse(Long id, String name, String description, String type,
                              Long ownerId, boolean isActive, String settings,
                              LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.type = type;
        this.ownerId = ownerId;
        this.isActive = isActive;
        this.settings = settings;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    
    public Long getOwnerId() { return ownerId; }
    public void setOwnerId(Long ownerId) { this.ownerId = ownerId; }
    
    public boolean isActive() { return isActive; }
    public void setActive(boolean active) { isActive = active; }
    
    public String getSettings() { return settings; }
    public void setSettings(String settings) { this.settings = settings; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}