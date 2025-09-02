package com.agileforge.application.ports.repositories;

import com.agileforge.domain.entities.RefreshToken;
import java.util.Optional;
import java.util.List;


public interface RefreshTokenRepositoryPort {
    
   
    RefreshToken save(RefreshToken refreshToken);
    
 
  
    Optional<RefreshToken> findByToken(String token);
    

    List<RefreshToken> findByUserId(Long userId);
    

    void deleteByToken(String token);
    

    void deleteAllByUserId(Long userId);
    

    void deleteExpiredTokens();
    
 
    boolean existsByToken(String token);
}