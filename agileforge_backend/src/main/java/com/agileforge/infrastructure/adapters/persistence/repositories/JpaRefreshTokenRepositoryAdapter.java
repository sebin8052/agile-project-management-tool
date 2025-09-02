package com.agileforge.infrastructure.adapters.persistence.repositories;

import com.agileforge.application.ports.repositories.RefreshTokenRepositoryPort;
import com.agileforge.domain.entities.RefreshToken;
import com.agileforge.infrastructure.adapters.persistence.entities.RefreshTokenJpaEntity;
import com.agileforge.infrastructure.adapters.persistence.mappers.RefreshTokenPersistenceMapper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;


@Repository
@Transactional
public class JpaRefreshTokenRepositoryAdapter implements RefreshTokenRepositoryPort {
    

    private final JpaRefreshTokenRepositoryInterface jpaRepository;
    private final RefreshTokenPersistenceMapper mapper;
    

    public JpaRefreshTokenRepositoryAdapter(JpaRefreshTokenRepositoryInterface jpaRepository,
                                           RefreshTokenPersistenceMapper mapper) {
        this.jpaRepository = jpaRepository;
        this.mapper = mapper;
    }
    

    @Override
    public RefreshToken save(RefreshToken refreshToken) {
        try {

            RefreshTokenJpaEntity jpaEntity = mapper.toJpaEntity(refreshToken);
            

            RefreshTokenJpaEntity savedJpaEntity = jpaRepository.save(jpaEntity);
            

            return mapper.toDomainEntity(savedJpaEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to save refresh token: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public Optional<RefreshToken> findByToken(String token) {
        try {

            Optional<RefreshTokenJpaEntity> jpaEntity = jpaRepository.findByToken(token);
            

            return jpaEntity.map(mapper::toDomainEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to find refresh token: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public List<RefreshToken> findByUserId(Long userId) {
        try {

            List<RefreshTokenJpaEntity> jpaEntities = jpaRepository.findByUserId(userId);
            

            return jpaEntities.stream()
                    .map(mapper::toDomainEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            throw new RuntimeException("Failed to find refresh tokens by user ID: " + e.getMessage(), e);
        }
    }
    

    @Override
    public void deleteByToken(String token) {
        try {

            jpaRepository.deleteByToken(token);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete refresh token: " + e.getMessage(), e);
        }
    }
    

    @Override
    public void deleteAllByUserId(Long userId) {
        try {

            jpaRepository.deleteAllByUserId(userId);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete all refresh tokens for user: " + e.getMessage(), e);
        }
    }
    

    @Override
    public void deleteExpiredTokens() {
        try {

            LocalDateTime now = LocalDateTime.now();
            jpaRepository.deleteExpiredTokens(now);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete expired tokens: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public boolean existsByToken(String token) {
        try {

            return jpaRepository.existsByToken(token);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to check token existence: " + e.getMessage(), e);
        }
    }
}