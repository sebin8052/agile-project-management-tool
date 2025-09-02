package com.agileforge.domain.enums;


public enum WorkspaceRole {
    

    ADMIN("Admin", "Full workspace management permissions"),
    

    USER("User", "Standard workspace member permissions");
    

    private final String displayName;
    private final String description;
    

    WorkspaceRole(String displayName, String description) {
        this.displayName = displayName;
        this.description = description;
    }
    

    public String getDisplayName() {
        return displayName;
    }
    

    public String getDescription() {
        return description;
    }
}