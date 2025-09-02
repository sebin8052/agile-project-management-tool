package com.agileforge.infrastructure.adapters.web.dto.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;


public class CreateWorkspaceWebRequest {
    
   
    @NotBlank(message = "Workspace name is required")
    @Size(min = 1, max = 100, message = "Workspace name must be between 1 and 100 characters")
    private String name;
    

    @Size(max = 500, message = "Workspace description cannot exceed 500 characters")
    private String description;
    

    public CreateWorkspaceWebRequest() {}
    

    public CreateWorkspaceWebRequest(String name, String description) {
        this.name = name;
        this.description = description;
    }
    

    public String getName() { 
        return name; 
    }

    public void setName(String name) { 
        this.name = name; 
    }
    

    public String getDescription() { 
        return description; 
    }
    

    public void setDescription(String description) { 
        this.description = description; 
    }
}