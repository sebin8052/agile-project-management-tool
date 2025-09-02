package com.agileforge.domain.entities;

import com.agileforge.domain.enums.WorkspaceType;
import java.time.LocalDateTime;


public class Workspace {
    

    private Long id;                    
    private String name;              
    private String description;        
    private WorkspaceType type;         
    private Long ownerId;              
    

    private boolean isActive;           
    private String settings;          
    private LocalDateTime createdAt;   
    private LocalDateTime updatedAt;   
    

    public Workspace() {
        this.isActive = true;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    

    public Workspace(String name, String description, WorkspaceType type, Long ownerId) {

        if (name == null || name.trim().isEmpty()) {
            throw new IllegalArgumentException("Workspace name cannot be empty");
        }
        if (name.length() > 100) {
            throw new IllegalArgumentException("Workspace name cannot exceed 100 characters");
        }
        

        if (description != null && description.length() > 500) {
            throw new IllegalArgumentException("Workspace description cannot exceed 500 characters");
        }
        

        if (ownerId == null) {
            throw new IllegalArgumentException("Workspace must have an owner");
        }
        if (type == null) {
            throw new IllegalArgumentException("Workspace type is required");
        }
        

        this.name = name.trim();
        this.description = description != null ? description.trim() : null;
        this.type = type;
        this.ownerId = ownerId;
        this.isActive = true;
        this.settings = "{}"; 
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }
    

    public void updateWorkspace(String name, String description) {
        if (name != null && !name.trim().isEmpty()) {
            if (name.length() > 100) {
                throw new IllegalArgumentException("Workspace name cannot exceed 100 characters");
            }
            this.name = name.trim();
        }
        
        if (description != null) {
            if (description.length() > 500) {
                throw new IllegalArgumentException("Workspace description cannot exceed 500 characters");
            }
            this.description = description.trim();
        }
        
        this.updatedAt = LocalDateTime.now();
    }
    

    public void deactivate() {
        this.isActive = false;
        this.updatedAt = LocalDateTime.now();
    }
    

    public void activate() {
        this.isActive = true;
        this.updatedAt = LocalDateTime.now();
    }
    

    
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public WorkspaceType getType() { return type; }
    public void setType(WorkspaceType type) { this.type = type; }
    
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