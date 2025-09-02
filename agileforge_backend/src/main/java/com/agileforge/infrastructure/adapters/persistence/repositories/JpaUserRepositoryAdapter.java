package com.agileforge.infrastructure.adapters.persistence.repositories;

import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import com.agileforge.infrastructure.adapters.persistence.entities.UserJpaEntity;
import com.agileforge.infrastructure.adapters.persistence.mappers.UserPersistenceMapper;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;


@Repository
@Transactional
public class JpaUserRepositoryAdapter implements UserRepositoryPort {
    

    private final JpaUserRepositoryInterface jpaRepository;
    private final UserPersistenceMapper mapper;
    

    public JpaUserRepositoryAdapter(JpaUserRepositoryInterface jpaRepository,
                                   UserPersistenceMapper mapper) {
        this.jpaRepository = jpaRepository;
        this.mapper = mapper;
    }
    

    @Override
    public User save(User user) {
        try {

            UserJpaEntity jpaEntity = mapper.toJpaEntity(user);
            

            UserJpaEntity savedJpaEntity = jpaRepository.save(jpaEntity);
            

            return mapper.toDomainEntity(savedJpaEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to save user: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findByEmail(Email email) {
        try {

            Optional<UserJpaEntity> jpaEntity = jpaRepository.findByEmail(email.getValue());
            

            return jpaEntity.map(mapper::toDomainEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to find user by email: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findById(Long id) {
        try {

            Optional<UserJpaEntity> jpaEntity = jpaRepository.findById(id);
            

            return jpaEntity.map(mapper::toDomainEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to find user by ID: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public boolean existsByEmail(Email email) {
        try {

            return jpaRepository.existsByEmail(email.getValue());
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to check email existence: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findByEmailVerificationToken(String token) {
        try {

            Optional<UserJpaEntity> jpaEntity = jpaRepository.findByEmailVerificationToken(token);
            

            return jpaEntity.map(mapper::toDomainEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to find user by verification token: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public Optional<User> findByPasswordResetToken(String token) {
        try {

            Optional<UserJpaEntity> jpaEntity = jpaRepository.findByPasswordResetToken(token);
            

            return jpaEntity.map(mapper::toDomainEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to find user by reset token: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public List<User> findAll() {
        try {
        	System.out.println("Repository: Finding all users");
            List<UserJpaEntity> jpaEntities = jpaRepository.findAll();
            System.out.println("Repository: Found " + jpaEntities.size() + " users in database");
            

            return jpaEntities.stream()
                    .map(mapper::toDomainEntity)
                    .collect(Collectors.toList());
                    
        } catch (Exception e) {
            throw new RuntimeException("Failed to find all users: " + e.getMessage(), e);
        }
    }
    

    @Override
    public void delete(User user) {
        try {

            UserJpaEntity jpaEntity = mapper.toJpaEntity(user);
            

            jpaRepository.delete(jpaEntity);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete user: " + e.getMessage(), e);
        }
    }
    

    @Override
    @Transactional(readOnly = true)
    public long count() {
        try {

            return jpaRepository.count();
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to count users: " + e.getMessage(), e);
        }
    }
}