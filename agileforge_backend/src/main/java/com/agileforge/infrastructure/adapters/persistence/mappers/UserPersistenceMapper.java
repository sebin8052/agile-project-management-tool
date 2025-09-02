package com.agileforge.infrastructure.adapters.persistence.mappers;

import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import com.agileforge.domain.valueobjects.Password;
import com.agileforge.domain.enums.SystemRole;
import com.agileforge.domain.enums.AuthProvider;
import com.agileforge.infrastructure.adapters.persistence.entities.UserJpaEntity;
import org.springframework.stereotype.Component;


@Component
public class UserPersistenceMapper {
    

    public UserJpaEntity toJpaEntity(User domainUser) {
        if (domainUser == null) {
            return null;
        }
        
        UserJpaEntity jpaEntity = new UserJpaEntity();
        

        jpaEntity.setId(domainUser.getId());
        

        if (domainUser.getEmail() != null) {
            jpaEntity.setEmail(domainUser.getEmail().getValue());
        }
        

        if (domainUser.getEncodedPassword() != null) {
            jpaEntity.setPassword(domainUser.getEncodedPassword());
        }
        

        jpaEntity.setName(domainUser.getName());
        jpaEntity.setAvatarUrl(domainUser.getAvatarUrl());
        

        jpaEntity.setRole(mapToJpaRole(domainUser.getRole()));
        jpaEntity.setAuthProvider(mapToJpaAuthProvider(domainUser.getAuthProvider()));
        

        jpaEntity.setEmailVerified(domainUser.isEmailVerified());
        jpaEntity.setActive(domainUser.isActive());
        

        jpaEntity.setEmailVerificationToken(domainUser.getEmailVerificationToken());
        jpaEntity.setEmailVerificationTokenExpiry(domainUser.getVerificationTokenExpiry()); 
        
        jpaEntity.setPasswordResetToken(domainUser.getPasswordResetToken());
        jpaEntity.setPasswordResetExpires(domainUser.getPasswordResetExpires());
        

        jpaEntity.setLastLogin(domainUser.getLastLogin());
        jpaEntity.setCreatedAt(domainUser.getCreatedAt());
        jpaEntity.setUpdatedAt(domainUser.getUpdatedAt());
        
        return jpaEntity;
    }
    

    public User toDomainEntity(UserJpaEntity jpaEntity) {
        if (jpaEntity == null) {
            return null;
        }
        
        try {

            Email email = new Email(jpaEntity.getEmail());
            

            Password encodedPassword = Password.fromEncoded(
                jpaEntity.getPassword() != null ? jpaEntity.getPassword() : ""
            );
            

            User domainUser = new User();
            

            domainUser.setId(jpaEntity.getId());
            

            domainUser.setEmail(email);
            domainUser.setPassword(encodedPassword);
            domainUser.setEncodedPassword(jpaEntity.getPassword());
            

            domainUser.setName(jpaEntity.getName());
            domainUser.setAvatarUrl(jpaEntity.getAvatarUrl());
            

            domainUser.setRole(mapToDomainRole(jpaEntity.getRole()));
            domainUser.setAuthProvider(mapToDomainAuthProvider(jpaEntity.getAuthProvider()));
            

            domainUser.setEmailVerified(jpaEntity.isEmailVerified());
            domainUser.setActive(jpaEntity.isActive());
            

            domainUser.setEmailVerificationToken(jpaEntity.getEmailVerificationToken());
            domainUser.setEmailVerificationTokenExpiry(jpaEntity.getEmailVerificationTokenExpiry()); 
            
            domainUser.setPasswordResetToken(jpaEntity.getPasswordResetToken());
            domainUser.setPasswordResetExpires(jpaEntity.getPasswordResetExpires());
            

            domainUser.setLastLogin(jpaEntity.getLastLogin());
            domainUser.setCreatedAt(jpaEntity.getCreatedAt());
            domainUser.setUpdatedAt(jpaEntity.getUpdatedAt());
            
            return domainUser;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to map JPA entity to domain entity: " + e.getMessage(), e);
        }
    }
    

    private UserJpaEntity.Role mapToJpaRole(SystemRole domainRole) {
        if (domainRole == null) {
            return UserJpaEntity.Role.USER;
        }
        
        switch (domainRole) {
            case ADMIN:
                return UserJpaEntity.Role.ADMIN;
            case SUPER_ADMIN:
                return UserJpaEntity.Role.SUPER_ADMIN;
            case USER:
            default:
                return UserJpaEntity.Role.USER;
        }
    }
    

    private SystemRole mapToDomainRole(UserJpaEntity.Role jpaRole) {
        if (jpaRole == null) {
            return SystemRole.USER;
        }
        
        switch (jpaRole) {
            case ADMIN:
                return SystemRole.ADMIN;
            case SUPER_ADMIN:
                return SystemRole.SUPER_ADMIN;
            case USER:
            default:
                return SystemRole.USER;
        }
    }
    

    private UserJpaEntity.AuthProvider mapToJpaAuthProvider(AuthProvider domainProvider) {
        if (domainProvider == null) {
            return UserJpaEntity.AuthProvider.LOCAL;
        }
        
        switch (domainProvider) {
            case GOOGLE:
                return UserJpaEntity.AuthProvider.GOOGLE;
            case GITHUB:
                return UserJpaEntity.AuthProvider.GITHUB;
       
            case LOCAL:
            default:
                return UserJpaEntity.AuthProvider.LOCAL;
        }
    }
    

    private AuthProvider mapToDomainAuthProvider(UserJpaEntity.AuthProvider jpaProvider) {
        if (jpaProvider == null) {
            return AuthProvider.LOCAL;
        }
        
        switch (jpaProvider) {
            case GOOGLE:
                return AuthProvider.GOOGLE;
            case GITHUB:
                return AuthProvider.GITHUB;
           
            case LOCAL:
            default:
                return AuthProvider.LOCAL;
        }
    }
    
    
    
}

