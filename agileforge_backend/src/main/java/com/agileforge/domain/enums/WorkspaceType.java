package com.agileforge.domain.enums;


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