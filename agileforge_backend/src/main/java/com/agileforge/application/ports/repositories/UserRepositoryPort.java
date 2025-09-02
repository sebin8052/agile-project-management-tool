package com.agileforge.application.ports.repositories;

import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import java.util.Optional;
import java.util.List;


public interface UserRepositoryPort {
    
 
    User save(User user);
    

    Optional<User> findByEmail(Email email);
    

    Optional<User> findById(Long id);
    

    boolean existsByEmail(Email email);
    

    Optional<User> findByEmailVerificationToken(String token);
    

    Optional<User> findByPasswordResetToken(String token);
    

    List<User> findAll();
    

    void delete(User user);
    

    long count();
    
    
    
  
}