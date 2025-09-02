package com.agileforge.infrastructure.adapters.persistence.mappers;

import com.agileforge.domain.entities.RefreshToken;
import com.agileforge.infrastructure.adapters.persistence.entities.RefreshTokenJpaEntity;
import org.springframework.stereotype.Component;


@Component
public class RefreshTokenPersistenceMapper {
    

    public RefreshTokenJpaEntity toJpaEntity(RefreshToken domainToken) {
        if (domainToken == null) {
            return null;
        }
        
        RefreshTokenJpaEntity jpaEntity = new RefreshTokenJpaEntity();
        

        jpaEntity.setId(domainToken.getId());
        jpaEntity.setToken(domainToken.getToken());
        jpaEntity.setUserId(domainToken.getUserId());
        jpaEntity.setExpiryDate(domainToken.getExpiryDate());
        

        jpaEntity.setRevoked(domainToken.isRevoked());
        jpaEntity.setUsed(domainToken.isUsed());
        

        jpaEntity.setCreatedAt(domainToken.getCreatedAt());
        jpaEntity.setLastUsedAt(domainToken.getLastUsedAt());
        jpaEntity.setRevokedAt(domainToken.getRevokedAt());
        
        return jpaEntity;
    }
    

    public RefreshToken toDomainEntity(RefreshTokenJpaEntity jpaEntity) {
        if (jpaEntity == null) {
            return null;
        }
        

        RefreshToken domainToken = new RefreshToken(
            jpaEntity.getToken(),
            jpaEntity.getUserId(),
            jpaEntity.getExpiryDate()
        );
        

        domainToken.setId(jpaEntity.getId());
        

        if (jpaEntity.isUsed()) {

            forceTokenUsed(domainToken, jpaEntity.getLastUsedAt());
        }
        
        if (jpaEntity.isRevoked()) {

            domainToken.revoke("Restored from database");
        }
        
        return domainToken;
    }

    private void forceTokenUsed(RefreshToken domainToken, java.time.LocalDateTime lastUsedAt) {

        try {

            if (domainToken.isValid()) {
                domainToken.markAsUsed();

            }
        } catch (Exception e) {

            System.err.println("Could not restore token used state: " + e.getMessage());
        }
    }
}