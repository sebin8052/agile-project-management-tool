
package com.agileforge.infrastructure.adapters.web.dto.requests;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotNull;


public class UpdateUserStatusWebRequest {
    
    @JsonProperty("isActive")
    @NotNull(message = "Status is required")
    private Boolean isActive;
    
  
    public UpdateUserStatusWebRequest() {}
    
    public UpdateUserStatusWebRequest(Boolean isActive) {
        this.isActive = isActive;
    }
    

    public Boolean isActive() { return isActive; }
    public void setActive(Boolean active) { isActive = active; }
}