package com.agileforge.infrastructure.adapters.web.mappers;

import com.agileforge.application.dto.requests.CreateWorkspaceRequest;
import com.agileforge.application.dto.responses.WorkspaceResponse;
import com.agileforge.infrastructure.adapters.web.dto.requests.CreateWorkspaceWebRequest;
import com.agileforge.infrastructure.adapters.web.dto.responses.WorkspaceWebResponse;
import org.springframework.stereotype.Component;


@Component
public class WorkspaceWebMapper {
    
    
    public CreateWorkspaceRequest toApplicationRequest(CreateWorkspaceWebRequest webRequest) {
        
       
        if (webRequest == null) {
            return null;
        }
        
       
        return new CreateWorkspaceRequest(
            webRequest.getName(),        
            webRequest.getDescription()  
        );
    }
    

    public WorkspaceWebResponse toWebResponse(WorkspaceResponse applicationResponse) {
        

        if (applicationResponse == null) {
            return null;
        }
        

        return new WorkspaceWebResponse(
            applicationResponse.getId(),                
            applicationResponse.getName(),              
            applicationResponse.getDescription(),       
            applicationResponse.getType(),            
            applicationResponse.getOwnerId(),          
            applicationResponse.isActive(),           
            applicationResponse.getSettings(),        
            applicationResponse.getCreatedAt(),       
            applicationResponse.getUpdatedAt()         
        );
    }
}