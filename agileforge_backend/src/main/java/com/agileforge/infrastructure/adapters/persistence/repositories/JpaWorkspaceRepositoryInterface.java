package com.agileforge.infrastructure.adapters.persistence.repositories;

import com.agileforge.infrastructure.adapters.persistence.entities.WorkspaceJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface JpaWorkspaceRepositoryInterface extends JpaRepository<WorkspaceJpaEntity, Long> {
    
    
    boolean existsByNameAndOwnerId(String name, Long ownerId);
    
    
    List<WorkspaceJpaEntity> findByOwnerId(Long ownerId);
    
    
    List<WorkspaceJpaEntity> findByOwnerIdAndIsActiveTrue(Long ownerId);
    
    List<WorkspaceJpaEntity> findByIsActiveTrue();
    
    
    Optional<WorkspaceJpaEntity> findByNameAndOwnerId(String name, Long ownerId);
    
    
    long countByOwnerId(Long ownerId);
    
    long countByOwnerIdAndIsActiveTrue(Long ownerId);
    
    
    @Query("SELECT w FROM WorkspaceJpaEntity w WHERE w.id = :workspaceId AND w.isActive = true")
    Optional<WorkspaceJpaEntity> findActiveWorkspaceById(@Param("workspaceId") Long workspaceId);
    
    

}