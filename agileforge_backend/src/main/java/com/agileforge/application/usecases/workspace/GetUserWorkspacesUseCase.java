package com.agileforge.application.usecases.workspace;

import com.agileforge.application.dto.responses.WorkspaceResponse;
import com.agileforge.application.ports.repositories.WorkspaceRepositoryPort;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.Workspace;
import com.agileforge.domain.entities.User;

import java.util.List;
import java.util.stream.Collectors;


public class GetUserWorkspacesUseCase {
    

    private final WorkspaceRepositoryPort workspaceRepository;
    private final UserRepositoryPort userRepository;
    

    public GetUserWorkspacesUseCase(WorkspaceRepositoryPort workspaceRepository,
                                   UserRepositoryPort userRepository) {
        this.workspaceRepository = workspaceRepository;
        this.userRepository = userRepository;
    }
    

    public List<WorkspaceResponse> execute(String authenticatedUserEmail) {
        
      
        System.out.println("Retrieving workspaces for authenticated user: " + authenticatedUserEmail);
        
     
        User authenticatedUser = userRepository.findByEmail(new com.agileforge.domain.valueobjects.Email(authenticatedUserEmail))
            .orElseThrow(() -> new RuntimeException("Authenticated user not found in database"));
            
        if (!authenticatedUser.isActive()) {
            throw new RuntimeException("User account is not active. Cannot retrieve workspaces.");
        }
        
        Long authenticatedUserId = authenticatedUser.getId();
        System.out.println("User validation passed for: " + authenticatedUserEmail + " (ID: " + authenticatedUserId + ")");
        
      
        List<Workspace> userWorkspaces = workspaceRepository.findByOwnerIdAndIsActiveTrue(authenticatedUserId);
        
        System.out.println("Found " + userWorkspaces.size() + " active workspace(s) for user: " + authenticatedUserEmail);
        
      
        List<WorkspaceResponse> workspaceResponses = userWorkspaces.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        
      
        System.out.println("Successfully retrieved workspaces for user: " + authenticatedUserEmail);
        
       
        
        return workspaceResponses;
    }
    

    private WorkspaceResponse mapToResponse(Workspace workspace) {
        return new WorkspaceResponse(
            workspace.getId(),                  
            workspace.getName(),                
            workspace.getDescription(),          
            workspace.getType().name(),          
            workspace.getOwnerId(),          
            workspace.isActive(),               
            workspace.getSettings(),            
            workspace.getCreatedAt(),           
            workspace.getUpdatedAt()          
        );
    }
}