package com.agileforge.infrastructure.adapters.persistence.repositories;

import com.agileforge.infrastructure.adapters.persistence.entities.UserJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.List;


@Repository
public interface JpaUserRepositoryInterface extends JpaRepository<UserJpaEntity, Long> {
    

    Optional<UserJpaEntity> findByEmail(String email);
    boolean existsByEmail(String email);
    Optional<UserJpaEntity> findByEmailVerificationToken(String token);
    Optional<UserJpaEntity> findByPasswordResetToken(String token);
    

    long countByRole(UserJpaEntity.Role role);
    long countByEmailVerified(boolean emailVerified);
    long countByIsActive(boolean isActive);
    

    @Query("SELECT u FROM UserJpaEntity u WHERE u.name LIKE %:searchTerm% OR u.email LIKE %:searchTerm%")
    List<UserJpaEntity> searchByNameOrEmail(@Param("searchTerm") String searchTerm);
    
    @Query("SELECT u FROM UserJpaEntity u WHERE u.role = :role AND u.isActive = true")
    List<UserJpaEntity> findActiveUsersByRole(@Param("role") UserJpaEntity.Role role);
    

    @Query("SELECT u FROM UserJpaEntity u WHERE u.emailVerified = false AND u.createdAt < :cutoffDate")
    List<UserJpaEntity> findUnverifiedUsersOlderThan(@Param("cutoffDate") java.time.LocalDateTime cutoffDate);
}