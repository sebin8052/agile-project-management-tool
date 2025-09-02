

package com.agileforge.application.usecases.workspace;

import com.agileforge.application.dto.requests.CreateWorkspaceRequest;
import com.agileforge.application.dto.responses.WorkspaceResponse;
import com.agileforge.application.ports.repositories.WorkspaceRepositoryPort;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.Workspace;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.enums.WorkspaceType;


public class CreateWorkspaceUseCase {
    

    private final WorkspaceRepositoryPort workspaceRepository;
    private final UserRepositoryPort userRepository;
    

    public CreateWorkspaceUseCase(WorkspaceRepositoryPort workspaceRepository, 
                                UserRepositoryPort userRepository) {
        this.workspaceRepository = workspaceRepository;
        this.userRepository = userRepository;
    }
    

    public WorkspaceResponse execute(CreateWorkspaceRequest request, String authenticatedUserEmail) {
        

        System.out.println(" Creating workspace for authenticated user: " + authenticatedUserEmail);
        

        User authenticatedUser = userRepository.findByEmail(new com.agileforge.domain.valueobjects.Email(authenticatedUserEmail))
            .orElseThrow(() -> new RuntimeException("Authenticated user not found in database"));
            
        if (!authenticatedUser.isActive()) {
            throw new RuntimeException("User account is not active. Cannot create workspace.");
        }
        
        Long authenticatedUserId = authenticatedUser.getId();
        System.out.println(" User validation passed for: " + authenticatedUserEmail + " (ID: " + authenticatedUserId + ")");
        

        boolean nameExists = workspaceRepository.existsByNameAndOwnerId(
            request.getName(), 
            authenticatedUserId
        );
        
        if (nameExists) {
            throw new RuntimeException("Workspace with name '" + request.getName() + 
                                     "' already exists. Please choose a different name.");
        }
        
        System.out.println("✅ Workspace name uniqueness validated: " + request.getName());
        

        Workspace workspace = new Workspace(
            request.getName(),
            request.getDescription(), 
            WorkspaceType.DEVELOPMENT,  
            authenticatedUserId        
        );
        
        System.out.println(" Creating workspace: " + workspace.getName() + 
                          " | Owner: " + authenticatedUserId + 
                          " | Type: " + workspace.getType().getDisplayName());
        

        Workspace savedWorkspace = workspaceRepository.save(workspace);
        
        System.out.println(" Workspace created successfully!");
        System.out.println("   → ID: " + savedWorkspace.getId());
        System.out.println("   → Name: " + savedWorkspace.getName());
        System.out.println("   → Owner: " + authenticatedUserId + " (now workspace ADMIN)");
        

        WorkspaceResponse response = mapToResponse(savedWorkspace);
        

        
        return response;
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


