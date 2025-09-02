package com.agileforge.application.ports.repositories;

import com.agileforge.domain.entities.Workspace;
import java.util.List;
import java.util.Optional;


public interface WorkspaceRepositoryPort {
    

    Workspace save(Workspace workspace);
    

    Optional<Workspace> findById(Long id);
    

    boolean existsByNameAndOwnerId(String name, Long ownerId);
    

    List<Workspace> findByOwnerId(Long ownerId);
    

    List<Workspace> findByOwnerIdAndIsActiveTrue(Long ownerId);
    

    List<Workspace> findByIsActiveTrue();

    
//    List<Workspace> findWorkspacesByUserEmail(String userEmail);
}