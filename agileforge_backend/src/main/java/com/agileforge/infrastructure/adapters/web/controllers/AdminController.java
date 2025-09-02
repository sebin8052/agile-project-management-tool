package com.agileforge.infrastructure.adapters.web.controllers;

import com.agileforge.application.usecases.admin.GetAllUsersUseCase;
import com.agileforge.application.usecases.admin.UpdateUserStatusUseCase;
import com.agileforge.application.dto.requests.UpdateUserStatusRequest;
import com.agileforge.application.dto.responses.AdminUserResponse;
import com.agileforge.domain.enums.SystemRole;
import com.agileforge.infrastructure.adapters.web.dto.requests.UpdateUserStatusWebRequest;
import com.agileforge.infrastructure.adapters.web.dto.responses.AdminUserWebResponse;
import com.agileforge.infrastructure.adapters.web.mappers.AuthWebMapper;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;

import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;


@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {
    
    private final GetAllUsersUseCase getAllUsersUseCase;
    private final UpdateUserStatusUseCase updateUserStatusUseCase;
    private final AuthWebMapper authWebMapper;
    
    public AdminController(GetAllUsersUseCase getAllUsersUseCase,
                          UpdateUserStatusUseCase updateUserStatusUseCase,
                          AuthWebMapper authWebMapper) {
        this.getAllUsersUseCase = getAllUsersUseCase;
        this.updateUserStatusUseCase = updateUserStatusUseCase;
        this.authWebMapper = authWebMapper;
    }
    

    @GetMapping("/users")
    public ResponseEntity<List<AdminUserWebResponse>> getAllUsers(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) Boolean status) {
        
        try {

            SystemRole requesterRole = getCurrentUserRole();
            
            System.out.println("Admin getAllUsers called by role: " + requesterRole);
            System.out.println("Search: " + search + ", Role: " + role + ", Status: " + status);
            

            SystemRole roleFilter = null;
            if (role != null && !role.trim().isEmpty()) {
                try {
                    roleFilter = SystemRole.valueOf(role.toUpperCase());
                } catch (IllegalArgumentException e) {
                    System.out.println("Invalid role filter: " + role);
                    return ResponseEntity.badRequest().build();
                }
            }
            

            List<AdminUserResponse> users = getAllUsersUseCase.execute(
                requesterRole, search, roleFilter, status
            );
            
            System.out.println("Found " + users.size() + " users");
            

            List<AdminUserWebResponse> webResponse = authWebMapper.toWebResponseList(users);
            
            return ResponseEntity.ok(webResponse);
            
        } catch (SecurityException e) {
            System.out.println("Security exception: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            System.out.println("Error in getAllUsers: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    

    @PutMapping("/users/{userId}/status")
    public ResponseEntity<AdminUserWebResponse> updateUserStatus(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateUserStatusWebRequest webRequest) {
        
        try {
           
            SystemRole requesterRole = getCurrentUserRole();
            
            System.out.println("Admin updateUserStatus called by role: " + requesterRole);
            System.out.println("UserId: " + userId + ", New Status: " + webRequest.isActive());
            
         
            UpdateUserStatusRequest appRequest = authWebMapper.toApplicationRequest(userId, webRequest);
            
         
            AdminUserResponse appResponse = updateUserStatusUseCase.execute(requesterRole, appRequest);
            
            System.out.println("Updated user status successfully");
            

            AdminUserWebResponse webResponse = authWebMapper.toWebResponse(appResponse);
            
            return ResponseEntity.ok(webResponse);
            
        } catch (SecurityException e) {
            System.out.println("Security exception: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (IllegalArgumentException e) {
            System.out.println("Bad request: " + e.getMessage());
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            System.out.println("Error in updateUserStatus: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    

    @GetMapping("/welcome")
    public ResponseEntity<String> getWelcomeMessage() {
        
        try {

            SystemRole requesterRole = getCurrentUserRole();
            
            System.out.println("Admin welcome called by role: " + requesterRole);
            

            if (!requesterRole.canAccessAdminPanel()) {
                System.out.println("Access denied for role: " + requesterRole);
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            
            return ResponseEntity.ok("Welcome to AgileForge Admin Panel");
            
        } catch (SecurityException e) {
            System.out.println("Security exception in welcome: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        } catch (Exception e) {
            System.out.println("Error in getWelcomeMessage: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    

    private SystemRole getCurrentUserRole() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            System.out.println("Authentication: " + auth);
            System.out.println("Principal type: " + auth.getPrincipal().getClass().getName());
            System.out.println("Authorities: " + auth.getAuthorities());
            

            SystemRole role = auth.getAuthorities().stream()
                .filter(authority -> authority.getAuthority().startsWith("ROLE_"))
                .map(authority -> authority.getAuthority().substring(5))
                .map(SystemRole::valueOf)
                .findFirst()
                .orElse(SystemRole.USER);
                
            System.out.println("Extracted role: " + role);
            return role;
            
        } catch (Exception e) {
            System.out.println("Error extracting user role: " + e.getMessage());
            e.printStackTrace();
            return SystemRole.USER;
        }
    }
}




