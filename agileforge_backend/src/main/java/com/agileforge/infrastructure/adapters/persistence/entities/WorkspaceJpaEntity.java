package com.agileforge.infrastructure.adapters.persistence.entities;

import jakarta.persistence.*;
import java.time.LocalDateTime;


@Entity
@Table(name = "workspaces",
       uniqueConstraints = {
           @UniqueConstraint(columnNames = {"name", "owner_id"}, 
                           name = "unique_workspace_name_per_owner")
       })
public class WorkspaceJpaEntity {
    

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    

    @Column(name = "name", nullable = false, length = 100)
    private String name;
    
    @Column(name = "description", length = 500)
    private String description;
    

    @Enumerated(EnumType.STRING)
    @Column(name = "type", nullable = false)
    private WorkspaceType type = WorkspaceType.DEVELOPMENT;
    

    @Column(name = "owner_id", nullable = false)
    private Long ownerId;
    

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;
    
    @Column(name = "settings", columnDefinition = "TEXT")
    private String settings = "{}";
    

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
    

    public enum WorkspaceType {
        DEVELOPMENT("Software Development");
        
        private final String displayName;
        
        WorkspaceType(String displayName) {
            this.displayName = displayName;
        }
        
        public String getDisplayName() {
            return displayName;
        }
    }
    

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.settings == null) {
            this.settings = "{}";
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
    

    public WorkspaceJpaEntity() {}
    

    public WorkspaceJpaEntity(String name, String description, WorkspaceType type, Long ownerId) {
        this.name = name;
        this.description = description;
        this.type = type;
        this.ownerId = ownerId;
        this.isActive = true;
        this.settings = "{}";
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
    
    public Boolean getIsActive() { return isActive; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    
    public String getSettings() { return settings; }
    public void setSettings(String settings) { this.settings = settings; }
    
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}