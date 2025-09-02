package com.agileforge.application.usecases.admin;

import com.agileforge.application.dto.requests.UpdateUserStatusRequest;
import com.agileforge.application.dto.responses.AdminUserResponse;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.enums.SystemRole;
import com.agileforge.domain.exceptions.UserNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;


@Service
@Transactional
public class UpdateUserStatusUseCase {
    
    private final UserRepositoryPort userRepository;
    
    public UpdateUserStatusUseCase(UserRepositoryPort userRepository) {
        this.userRepository = userRepository;
    }
    

    public AdminUserResponse execute(SystemRole requesterRole, UpdateUserStatusRequest request) {
        

        if (!requesterRole.canAccessAdminPanel()) {
            throw new SecurityException("Insufficient permissions to update user status");
        }
        

        User targetUser = userRepository.findById(request.getUserId())
            .orElseThrow(() -> new UserNotFoundException("User not found with ID: " + request.getUserId()));
        

        targetUser.setActive(request.isActive());
        targetUser.setUpdatedAt(LocalDateTime.now());
        

        User updatedUser = userRepository.save(targetUser);
        

        return convertToAdminResponse(updatedUser);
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