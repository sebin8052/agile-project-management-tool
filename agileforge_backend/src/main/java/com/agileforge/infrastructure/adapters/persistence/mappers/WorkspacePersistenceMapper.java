package com.agileforge.infrastructure.adapters.persistence.mappers;

import com.agileforge.domain.entities.Workspace;
import com.agileforge.domain.enums.WorkspaceType;
import com.agileforge.infrastructure.adapters.persistence.entities.WorkspaceJpaEntity;
import org.springframework.stereotype.Component;


@Component
public class WorkspacePersistenceMapper {
    

    public WorkspaceJpaEntity toJpaEntity(Workspace domainWorkspace) {
        if (domainWorkspace == null) {
            return null;
        }
        
        try {
            WorkspaceJpaEntity jpaEntity = new WorkspaceJpaEntity();
            

            jpaEntity.setId(domainWorkspace.getId());
            

            jpaEntity.setName(domainWorkspace.getName());
            jpaEntity.setDescription(domainWorkspace.getDescription());
            jpaEntity.setOwnerId(domainWorkspace.getOwnerId());
            

            jpaEntity.setType(mapToJpaWorkspaceType(domainWorkspace.getType()));
            

            jpaEntity.setIsActive(domainWorkspace.isActive());
            jpaEntity.setSettings(domainWorkspace.getSettings());
            

            jpaEntity.setCreatedAt(domainWorkspace.getCreatedAt());
            jpaEntity.setUpdatedAt(domainWorkspace.getUpdatedAt());
            
            return jpaEntity;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to map domain entity to JPA entity: " + e.getMessage(), e);
        }
    }
    

    public Workspace toDomainEntity(WorkspaceJpaEntity jpaEntity) {
        if (jpaEntity == null) {
            return null;
        }
        
        try {

            Workspace domainWorkspace = new Workspace();
            

            domainWorkspace.setId(jpaEntity.getId());
            

            domainWorkspace.setName(jpaEntity.getName());
            domainWorkspace.setDescription(jpaEntity.getDescription());
            domainWorkspace.setOwnerId(jpaEntity.getOwnerId());
            

            domainWorkspace.setType(mapToDomainWorkspaceType(jpaEntity.getType()));
            

            domainWorkspace.setActive(jpaEntity.getIsActive());
            domainWorkspace.setSettings(jpaEntity.getSettings());
            

            domainWorkspace.setCreatedAt(jpaEntity.getCreatedAt());
            domainWorkspace.setUpdatedAt(jpaEntity.getUpdatedAt());
            
            return domainWorkspace;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to map JPA entity to domain entity: " + e.getMessage(), e);
        }
    }
    

    private WorkspaceJpaEntity.WorkspaceType mapToJpaWorkspaceType(WorkspaceType domainType) {
        if (domainType == null) {
            return WorkspaceJpaEntity.WorkspaceType.DEVELOPMENT; // Default
        }
        
        switch (domainType) {
            case DEVELOPMENT:
                return WorkspaceJpaEntity.WorkspaceType.DEVELOPMENT;

            default:
                return WorkspaceJpaEntity.WorkspaceType.DEVELOPMENT;
        }
    }
    

    private WorkspaceType mapToDomainWorkspaceType(WorkspaceJpaEntity.WorkspaceType jpaType) {
        if (jpaType == null) {
            return WorkspaceType.DEVELOPMENT; // Default
        }
        
        switch (jpaType) {
            case DEVELOPMENT:
                return WorkspaceType.DEVELOPMENT;

            default:
                return WorkspaceType.DEVELOPMENT;
        }
    }
}