package com.agileforge.infrastructure.adapters.persistence.repositories;

import com.agileforge.infrastructure.adapters.persistence.entities.RefreshTokenJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.List;


@Repository
public interface JpaRefreshTokenRepositoryInterface extends JpaRepository<RefreshTokenJpaEntity, Long> {
    

    Optional<RefreshTokenJpaEntity> findByToken(String token);
    List<RefreshTokenJpaEntity> findByUserId(Long userId);
    boolean existsByToken(String token);
    

    void deleteByToken(String token);
    void deleteByUserId(Long userId);
    

    @Modifying
    @Query("DELETE FROM RefreshTokenJpaEntity rt WHERE rt.expiryDate < :currentTime")
    void deleteExpiredTokens(@Param("currentTime") LocalDateTime currentTime);
    
    @Modifying  
    @Query("DELETE FROM RefreshTokenJpaEntity rt WHERE rt.userId = :userId")
    void deleteAllByUserId(@Param("userId") Long userId);
    

    @Query("SELECT COUNT(rt) FROM RefreshTokenJpaEntity rt WHERE rt.userId = :userId AND rt.isRevoked = false AND rt.expiryDate > :currentTime")
    long countActiveTokensForUser(@Param("userId") Long userId, @Param("currentTime") LocalDateTime currentTime);
}