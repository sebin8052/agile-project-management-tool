package com.agileforge.domain.enums;


public enum SystemRole {
    

    USER(
        "User", 
        "Regular user with basic access permissions",
        1
    ),
    
 
    ADMIN(
        "Admin", 
        "Administrator with workspace creation and management permissions",
        2
    ),
    
 
    SUPER_ADMIN(
        "Super Admin", 
        "Platform administrator with full system access",
        3
    );
    

    private final String displayName;    
    private final String description;      
    private final int hierarchyLevel;      
    

    SystemRole(String displayName, String description, int hierarchyLevel) {
        this.displayName = displayName;
        this.description = description;
        this.hierarchyLevel = hierarchyLevel;
    }
    

    public String getDisplayName() { return displayName; }
    public String getDescription() { return description; }
    public int getHierarchyLevel() { return hierarchyLevel; }
    

    public boolean hasPermissionLevelOf(SystemRole requiredRole) {
        return this.hierarchyLevel >= requiredRole.hierarchyLevel;
    }
    

    public boolean canManage(SystemRole targetRole) {
       
        if (this.hierarchyLevel <= targetRole.hierarchyLevel) {
            return false;
        }
        
       
        return this == SUPER_ADMIN;
    }
    

    public boolean canCreateWorkspaces() {
        return this.hasPermissionLevelOf(ADMIN);
    }
    

    public boolean canAccessAdminPanel() {
        return this == SUPER_ADMIN;
    }
    
 
    public boolean canViewSystemAnalytics() {
        return this == SUPER_ADMIN;
    }
    

    public boolean canManageSubscriptions() {
        return this.hasPermissionLevelOf(ADMIN);
    }
    

    public SystemRole getNextRole() {
        switch (this) {
            case USER:
                return ADMIN;
            case ADMIN:
                return SUPER_ADMIN;
            case SUPER_ADMIN:
                return null; 
            default:
                return null;
        }
    }
    

    public SystemRole getPreviousRole() {
        switch (this) {
            case SUPER_ADMIN:
                return ADMIN;
            case ADMIN:
                return USER;
            case USER:
                return null; 
            default:
                return null;
        }
    }
    

    public String getCssClass() {
        switch (this) {
            case USER:
                return "role-user";
            case ADMIN:
                return "role-admin";
            case SUPER_ADMIN:
                return "role-super-admin";
            default:
                return "role-unknown";
        }
    }
    

    public String getColorCode() {
        switch (this) {
            case USER:
                return "#6c757d";      
            case ADMIN:
                return "#007bff";     
            case SUPER_ADMIN:
                return "#dc3545";      
            default:
                return "#6c757d";
        }
    }
    

    public static SystemRole fromDisplayName(String displayName) {
        for (SystemRole role : values()) {
            if (role.displayName.equalsIgnoreCase(displayName)) {
                return role;
            }
        }
        throw new IllegalArgumentException("Unknown role display name: " + displayName);
    }
    

    public static SystemRole getDefaultRole() {
        return USER;
    }
    

    public static SystemRole[] getManageableRoles(SystemRole managerRole) {
        switch (managerRole) {
            case SUPER_ADMIN:
                return new SystemRole[]{USER, ADMIN}; 
            case ADMIN:
                return new SystemRole[]{USER};        
            case USER:
                return new SystemRole[]{};           
            default:
                return new SystemRole[]{};
        }
    }
    

    @Override
    public String toString() {
        return displayName + " (Level " + hierarchyLevel + ")";
    }
}