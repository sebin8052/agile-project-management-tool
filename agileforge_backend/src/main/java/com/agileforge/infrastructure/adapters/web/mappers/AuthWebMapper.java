package com.agileforge.infrastructure.adapters.web.mappers;

import com.agileforge.application.dto.requests.*;
import com.agileforge.application.dto.responses.*;
import com.agileforge.infrastructure.adapters.web.dto.requests.*;
import com.agileforge.infrastructure.adapters.web.dto.responses.*;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Component;


@Component
public class AuthWebMapper {
    
    
    public RegisterUserRequest toApplicationRequest(RegisterUserWebRequest webRequest) {
        if (webRequest == null) {
            return null;
        }
        
        RegisterUserRequest appRequest = new RegisterUserRequest();
        appRequest.setEmail(webRequest.getEmail());
        appRequest.setPassword(webRequest.getPassword());
        appRequest.setConfirmPassword(webRequest.getConfirmPassword());
        appRequest.setName(webRequest.getName());
        appRequest.setAcceptTerms(webRequest.isAcceptTerms());
        
        return appRequest;
    }
    
   
    public LoginUserRequest toApplicationRequest(LoginUserWebRequest webRequest) {
        if (webRequest == null) {
            return null;
        }
        
        return new LoginUserRequest(
            webRequest.getEmail(),
            webRequest.getPassword()
        );
    }
    
   
    public ForgotPasswordRequest toApplicationRequest(ForgotPasswordWebRequest webRequest) {
        if (webRequest == null) {
            return null;
        }
        
        return new ForgotPasswordRequest(webRequest.getEmail());
    }
    
   
    public ResetPasswordRequest toApplicationRequest(ResetPasswordWebRequest webRequest) {
        if (webRequest == null) {
            return null;
        }
        
        return new ResetPasswordRequest(
            webRequest.getToken(),
            webRequest.getNewPassword(),
            webRequest.getConfirmPassword()
        );
    }
    
   
    public RefreshTokenRequest toApplicationRequest(RefreshTokenWebRequest webRequest) {
        if (webRequest == null) {
            return null;
        }
        
        return new RefreshTokenRequest(webRequest.getRefreshToken());
    }
    
    
    
    public UpdateUserStatusRequest toApplicationRequest(Long userId, UpdateUserStatusWebRequest webRequest) {
        return new UpdateUserStatusRequest(userId, webRequest.isActive());
    }
    
   
    public UserWebResponse toWebResponse(UserResponse appResponse) {
        if (appResponse == null) {
            return null;
        }
        
        UserWebResponse webResponse = new UserWebResponse();
        webResponse.setId(appResponse.getId());
        webResponse.setEmail(appResponse.getEmail());
        webResponse.setName(appResponse.getName());
        webResponse.setRole(appResponse.getRole());
        webResponse.setEmailVerified(appResponse.isEmailVerified());
        webResponse.setAvatarUrl(appResponse.getAvatarUrl());
        
        return webResponse;
    }
    
   
    public LoginWebResponse toWebResponse(LoginResponse appResponse) {
        if (appResponse == null) {
            return null;
        }
        
        LoginWebResponse webResponse = new LoginWebResponse();
        
       
        webResponse.setAccessToken(appResponse.getAccessToken());
        webResponse.setRefreshToken(appResponse.getRefreshToken());
        webResponse.setAccessTokenExpiresIn(appResponse.getAccessTokenExpiresIn());
        
       
        UserWebResponse userWebResponse = new UserWebResponse();
        userWebResponse.setId(appResponse.getUserId());
        userWebResponse.setEmail(appResponse.getEmail());
        userWebResponse.setName(appResponse.getName());
        userWebResponse.setRole(appResponse.getRole());
        
        userWebResponse.setEmailVerified(appResponse.isEmailVerified());
        
        webResponse.setUser(userWebResponse);
        
        return webResponse;
    }

    
    public GoogleAuthRequest toApplicationRequest(GoogleAuthWebRequest webRequest) {
        if (webRequest == null) {
            return null;
        }
        
        return new GoogleAuthRequest(webRequest.getIdToken());
    }
    
    
    public ApiResponse<String> toWebApiResponse(SimpleSuccessResponse appResponse) {
        if (appResponse == null) {
            return ApiResponse.error("Unknown error occurred");
        }
        
        if (appResponse.isSuccess()) { 
        	
            return ApiResponse.success(appResponse.getMessage());
        } else {
            return ApiResponse.error(appResponse.getMessage());
        }
    }
    
   
    public AdminUserWebResponse toWebResponse(AdminUserResponse appResponse) {
        AdminUserWebResponse webResponse = new AdminUserWebResponse();
        webResponse.setId(appResponse.getId());
        webResponse.setName(appResponse.getName());
        webResponse.setEmail(appResponse.getEmail());
        webResponse.setRole(appResponse.getRole());
        webResponse.setActive(appResponse.isActive());
        webResponse.setEmailVerified(appResponse.isEmailVerified());
        webResponse.setAuthProvider(appResponse.getAuthProvider());
        webResponse.setCanBeManaged(appResponse.isCanBeManaged());
        webResponse.setLastLogin(appResponse.getLastLogin());
        webResponse.setCreatedAt(appResponse.getCreatedAt());
        
        return webResponse;
    }
    
   
    public List<AdminUserWebResponse> toWebResponseList(List<AdminUserResponse> appResponses) {
        return appResponses.stream()
                .map(this::toWebResponse)
                .collect(Collectors.toList());
    }
    
    
}