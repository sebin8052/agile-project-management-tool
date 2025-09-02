package com.agileforge.infrastructure.adapters.security;

import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;


@Service
public class CustomUserDetailsService implements UserDetailsService {
    
    private final UserRepositoryPort userRepository;
    

    public CustomUserDetailsService(UserRepositoryPort userRepository) {
        this.userRepository = userRepository;
    }
    

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        
        System.out.println("🔍 Loading user details for: " + username);
        
        try {

            Email email = new Email(username);
            

            User user = userRepository.findByEmail(email)
                    .orElseThrow(() -> new UsernameNotFoundException(
                            "User not found with email: " + username));
            
   
            if (!user.isActive()) {
                throw new UsernameNotFoundException("User account is deactivated: " + username);
            }
            
            System.out.println(" User found: " + user.getEmail().getValue() + 
                             " with role: " + user.getRole());
            

            return new CustomUserPrincipal(user);
            
        } catch (Exception e) {
            System.err.println(" Failed to load user: " + username + " - " + e.getMessage());
            throw new UsernameNotFoundException("Failed to load user: " + username, e);
        }
    }
    

    public static class CustomUserPrincipal implements UserDetails {
        
        private final User user;
        
        public CustomUserPrincipal(User user) {
            this.user = user;
        }
        

        @Override
        public Collection<? extends GrantedAuthority> getAuthorities() {
            List<GrantedAuthority> authorities = new ArrayList<>();
            

            authorities.add(new SimpleGrantedAuthority("ROLE_" + user.getRole().toString()));
            

            switch (user.getRole()) {
                case SUPER_ADMIN:
                    authorities.add(new SimpleGrantedAuthority("SYSTEM_ADMIN"));
                    authorities.add(new SimpleGrantedAuthority("WORKSPACE_ADMIN"));
                    authorities.add(new SimpleGrantedAuthority("USER_ADMIN"));
                    break;
                case ADMIN:
                    authorities.add(new SimpleGrantedAuthority("WORKSPACE_ADMIN"));
                    authorities.add(new SimpleGrantedAuthority("USER_ADMIN"));
                    break;
                case USER:
                    authorities.add(new SimpleGrantedAuthority("WORKSPACE_USER"));
                    break;
            }
            
            return authorities;
        }
        

        @Override
        public String getPassword() {
            return user.getPassword().getValue(); 
        }
        

        @Override
        public String getUsername() {
            return user.getEmail().getValue();
        }
        

        
        @Override
        public boolean isAccountNonExpired() {

            return true;
        }
        
        @Override
        public boolean isAccountNonLocked() {

            return true;
        }
        
        @Override
        public boolean isCredentialsNonExpired() {

            return true;
        }
        
        @Override
        public boolean isEnabled() {

            return user.isActive() && user.isEmailVerified();
        }
        

        public User getUser() {
            return user;
        }
        

        public Long getUserId() {
            return user.getId();
        }
        

        public String getRole() {
            return user.getRole().toString();
        }
    }
}