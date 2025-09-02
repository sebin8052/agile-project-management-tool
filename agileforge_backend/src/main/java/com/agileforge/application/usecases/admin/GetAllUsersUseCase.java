package com.agileforge.application.usecases.admin;

import com.agileforge.application.dto.responses.AdminUserResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.enums.SystemRole;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
public class GetAllUsersUseCase {
    
    private final UserRepositoryPort userRepository;
    
    public GetAllUsersUseCase(UserRepositoryPort userRepository) {
        this.userRepository = userRepository;
    }
    

    public List<AdminUserResponse> execute(SystemRole requesterRole, 
                                         String searchQuery,
                                         SystemRole roleFilter,
                                         Boolean statusFilter) {
        
  
        if (!requesterRole.canAccessAdminPanel()) {
            throw new SecurityException("Insufficient permissions to access user management");
        }
        
 
        List<User> allUsers = userRepository.findAll();
        
     
        List<User> filteredUsers = allUsers.stream()
            .filter(user -> matchesSearchQuery(user, searchQuery))
            .filter(user -> matchesRoleFilter(user, roleFilter))
            .filter(user -> matchesStatusFilter(user, statusFilter))
            .collect(Collectors.toList());
        
      
        return filteredUsers.stream()
                .map(this::convertToAdminResponse)
                .collect(Collectors.toList());
    }
    

    private boolean matchesSearchQuery(User user, String searchQuery) {
        if (searchQuery == null || searchQuery.trim().isEmpty()) {
            return true; 
        }
        
        String query = searchQuery.trim().toLowerCase();
        return user.getName().toLowerCase().contains(query) ||
               user.getEmail().getValue().toLowerCase().contains(query);
    }
    

    private boolean matchesRoleFilter(User user, SystemRole roleFilter) {
        if (roleFilter == null) {
            return true; 
        }
        return user.getRole() == roleFilter;
    }
    

    private boolean matchesStatusFilter(User user, Boolean statusFilter) {
        if (statusFilter == null) {
            return true; 
        }
        return user.isActive() == statusFilter;
    }
    

    private AdminUserResponse convertToAdminResponse(User user) {
        AdminUserResponse response = new AdminUserResponse();
        response.setId(user.getId());
        response.setName(user.getName());
        response.setEmail(user.getEmail().getValue());
        response.setRole(user.getRole());
        response.setActive(user.isActive());
        response.setEmailVerified(user.isEmailVerified());
        response.setLastLogin(user.getLastLogin());
        response.setCreatedAt(user.getCreatedAt());
        response.setAuthProvider(user.getAuthProvider());
        response.setCanBeManaged(SystemRole.SUPER_ADMIN.canManage(user.getRole()));
        
        return response;
    }
}