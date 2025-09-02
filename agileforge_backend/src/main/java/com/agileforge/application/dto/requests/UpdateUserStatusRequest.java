
package com.agileforge.application.dto.requests;


public class UpdateUserStatusRequest {
    
    private Long userId;
    private Boolean isActive;
    

    public UpdateUserStatusRequest() {}
    
    public UpdateUserStatusRequest(Long userId, Boolean isActive) {
        this.userId = userId;
        this.isActive = isActive;
    }
    

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    
    public Boolean isActive() { return isActive; }
    public void setActive(Boolean active) { isActive = active; }
}