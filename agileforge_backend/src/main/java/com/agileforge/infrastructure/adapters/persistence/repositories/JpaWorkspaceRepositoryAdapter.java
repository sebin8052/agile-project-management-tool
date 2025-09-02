package com.agileforge.infrastructure.adapters.persistence.repositories;

import com.agileforge.application.ports.repositories.WorkspaceRepositoryPort;
import com.agileforge.domain.entities.Workspace;
import com.agileforge.infrastructure.adapters.persistence.entities.WorkspaceJpaEntity;
import com.agileforge.infrastructure.adapters.persistence.mappers.WorkspacePersistenceMapper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;


@Repository
@Transactional
public class JpaWorkspaceRepositoryAdapter implements WorkspaceRepositoryPort {
    

    private final JpaWorkspaceRepositoryInterface jpaRepository;
    private final WorkspacePersistenceMapper mapper;
    

    public JpaWorkspaceRepositoryAdapter(JpaWorkspaceRepositoryInterface jpaRepository,
                                        WorkspacePersistenceMapper mapper) {
        this.jpaRepository = jpaRepository;
        this.mapper = mapper;
    }
    

    @Override
    public Workspace save(Workspace workspace) {
        try {
            System.out.println(" Repository: Saving workspace: " + workspace.getName());
            
           
            WorkspaceJpaEntity jpaEntity = mapper.toJpaEntity(workspace);
            
            
            WorkspaceJpaEntity savedJpaEntity = jpaRepository.save(jpaEntity);
            
            System.out.println(" Repository: Workspace saved with ID: " + savedJpaEntity.getId());
            
          
            return mapper.toDomainEntity(savedJpaEntity);
            
        } catch (Exception e) {
            System.err.println(" Repository: Failed to save workspace: " + e.getMessage());
            throw new RuntimeException("Failed to save workspace: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public Optional<Workspace> findById(Long id) {
        try {
            System.out.println(" Repository: Finding workspace by ID: " + id);
            

            Optional<WorkspaceJpaEntity> jpaEntity = jpaRepository.findById(id);
            

            Optional<Workspace> result = jpaEntity.map(mapper::toDomainEntity);
            
            if (result.isPresent()) {
                System.out.println(" Repository: Workspace found: " + result.get().getName());
            } else {
                System.out.println(" Repository: Workspace not found with ID: " + id);
            }
            
            return result;
            
        } catch (Exception e) {
            System.err.println(" Repository: Failed to find workspace by ID: " + e.getMessage());
            throw new RuntimeException("Failed to find workspace by ID: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public boolean existsByNameAndOwnerId(String name, Long ownerId) {
        try {
            System.out.println(" Repository: Checking workspace name uniqueness: " + 
                             name + " for owner: " + ownerId);
            

            boolean exists = jpaRepository.existsByNameAndOwnerId(name, ownerId);
            
            System.out.println(" Repository: Workspace name exists: " + exists);
            return exists;
            
        } catch (Exception e) {
            System.err.println(" Repository: Failed to check workspace name uniqueness: " + e.getMessage());
            throw new RuntimeException("Failed to check workspace name uniqueness: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public List<Workspace> findByOwnerId(Long ownerId) {
        try {
            System.out.println(" Repository: Finding workspaces for owner: " + ownerId);
            

            List<WorkspaceJpaEntity> jpaEntities = jpaRepository.findByOwnerId(ownerId);
            
            System.out.println(" Repository: Found " + jpaEntities.size() + " workspaces for owner: " + ownerId);
            

            return jpaEntities.stream()
                    .map(mapper::toDomainEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            System.err.println(" Repository: Failed to find workspaces by owner: " + e.getMessage());
            throw new RuntimeException("Failed to find workspaces by owner: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public List<Workspace> findByOwnerIdAndIsActiveTrue(Long ownerId) {
        try {
            System.out.println(" Repository: Finding active workspaces for owner: " + ownerId);
            

            List<WorkspaceJpaEntity> jpaEntities = jpaRepository.findByOwnerIdAndIsActiveTrue(ownerId);
            
            System.out.println(" Repository: Found " + jpaEntities.size() + " active workspaces for owner: " + ownerId);
            

            return jpaEntities.stream()
                    .map(mapper::toDomainEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            System.err.println(" Repository: Failed to find active workspaces by owner: " + e.getMessage());
            throw new RuntimeException("Failed to find active workspaces by owner: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public List<Workspace> findByIsActiveTrue() {
        try {
            System.out.println(" Repository: Finding all active workspaces");
            

            List<WorkspaceJpaEntity> jpaEntities = jpaRepository.findByIsActiveTrue();
            
            System.out.println(" Repository: Found " + jpaEntities.size() + " active workspaces in system");
            

            return jpaEntities.stream()
                    .map(mapper::toDomainEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            System.err.println(" Repository: Failed to find all active workspaces: " + e.getMessage());
            throw new RuntimeException("Failed to find all active workspaces: " + e.getMessage(), e);
        }
    }
    

}