package com.agileforge.infrastructure.adapters.web.controllers;


import com.agileforge.application.usecases.workspace.CreateWorkspaceUseCase;
import com.agileforge.application.dto.requests.CreateWorkspaceRequest;
import com.agileforge.application.dto.responses.WorkspaceResponse;
import com.agileforge.infrastructure.adapters.web.dto.responses.ApiResponse;
import com.agileforge.infrastructure.adapters.web.dto.requests.CreateWorkspaceWebRequest;
import com.agileforge.infrastructure.adapters.web.dto.responses.WorkspaceWebResponse;
import com.agileforge.infrastructure.adapters.web.mappers.WorkspaceWebMapper;
import com.agileforge.application.usecases.workspace.GetUserWorkspacesUseCase;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;


@RestController
@RequestMapping("/api/workspaces")
@CrossOrigin(origins = "http://localhost:5173") 
public class WorkspaceController {
    

    private final CreateWorkspaceUseCase createWorkspaceUseCase;
    
    
    private final GetUserWorkspacesUseCase getUserWorkspacesUseCase;
    
    
    private final WorkspaceWebMapper workspaceWebMapper;
    

    public WorkspaceController(CreateWorkspaceUseCase createWorkspaceUseCase, GetUserWorkspacesUseCase getUserWorkspacesUseCase,
                             WorkspaceWebMapper workspaceWebMapper) {
    	 this.getUserWorkspacesUseCase = getUserWorkspacesUseCase;
    	this.createWorkspaceUseCase = createWorkspaceUseCase;
        this.workspaceWebMapper = workspaceWebMapper;
        
    }
    

    @PostMapping
    public ResponseEntity<ApiResponse<WorkspaceWebResponse>> createWorkspace(
            @Valid @RequestBody CreateWorkspaceWebRequest webRequest) {
        
        try {

            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String authenticatedUserEmail = authentication.getName(); 
            
            System.out.println("Workspace creation request received from user: " + authenticatedUserEmail);
            System.out.println(" Workspace name: " + webRequest.getName());
            

            CreateWorkspaceRequest applicationRequest = workspaceWebMapper.toApplicationRequest(webRequest);
            

            WorkspaceResponse applicationResponse = createWorkspaceUseCase.execute(
                applicationRequest, 
                authenticatedUserEmail  
            );
            

            WorkspaceWebResponse webResponse = workspaceWebMapper.toWebResponse(applicationResponse);
            

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success(
                        "Workspace created successfully! You are now the workspace admin.", 
                        webResponse
                    ));
                    
        } catch (RuntimeException e) {

            System.err.println(" Workspace creation failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
                    
        } catch (Exception e) {
 
            System.err.println(" Unexpected workspace creation error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Workspace creation failed. Please try again."));
        }
    }
    
    
    
    @GetMapping
    public ResponseEntity<ApiResponse<List<WorkspaceWebResponse>>> getUserWorkspaces() {
        
        try {

            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String authenticatedUserEmail = authentication.getName();
            
            System.out.println("Fetching workspaces for user: " + authenticatedUserEmail);
            

            List<WorkspaceResponse> applicationResponses = getUserWorkspacesUseCase.execute(authenticatedUserEmail);
            
            System.out.println("Found " + applicationResponses.size() + " workspaces for user: " + authenticatedUserEmail);
            
  
            List<WorkspaceWebResponse> webResponses = applicationResponses.stream()
                    .map(workspaceWebMapper::toWebResponse)
                    .collect(Collectors.toList());
            

            return ResponseEntity.ok(
                    ApiResponse.success(
                        "User workspaces retrieved successfully", 
                        webResponses
                    )
            );
                    
        } catch (RuntimeException e) {

            System.err.println("Workspace retrieval failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
                    
        } catch (Exception e) {

            System.err.println("Unexpected workspace retrieval error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Failed to retrieve workspaces. Please try again."));
        }
    }
    
    
    
    
    
    
    
    
    
    

}

