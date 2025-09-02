package com.agileforge.infrastructure.configuration;



import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.application.ports.services.PasswordEncoder;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import com.agileforge.domain.valueobjects.Password;
import com.agileforge.domain.enums.SystemRole;
import com.agileforge.domain.enums.AuthProvider;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.Optional;


@Component
public class DataInitializer implements CommandLineRunner {
    
    private final UserRepositoryPort userRepository;
    private final PasswordEncoder passwordEncoder;
    
    public DataInitializer(UserRepositoryPort userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    @Override
    public void run(String... args) throws Exception {
        System.out.println("Starting Data Initialization...");
        
        try {
        
            createDefaultSuperAdmin();
            createSampleUsers();
            
            System.out.println("Data Initialization completed successfully!");
            
        } catch (Exception e) {
            System.out.println("Data Initialization failed: " + e.getMessage());
            e.printStackTrace();
        }
    }
    
  
    private void createDefaultSuperAdmin() {
        String email = "superadmin@agileforge.com";
        
        try {
           
            Optional<User> existingSuperAdmin = userRepository.findByEmail(new Email(email));
            
            if (existingSuperAdmin.isPresent()) {
                System.out.println("Super Admin already exists: " + email);
                return;
            }
            
           
            String plainPassword = "SuperAdmin@123";
            String encodedPassword = passwordEncoder.encode(plainPassword);
            
 
            User superAdmin = new User(
                new Email(email),
                new Password(encodedPassword),
                "Super Administrator",
                AuthProvider.LOCAL
            );
            
           
            superAdmin.setEncodedPassword(encodedPassword);
            superAdmin.setRole(SystemRole.SUPER_ADMIN);
            superAdmin.setActive(true);
            superAdmin.setEmailVerified(true); 
            superAdmin.setLastLogin(LocalDateTime.now());
            
       
            User savedUser = userRepository.save(superAdmin);
            
            System.out.println("Created Super Admin: " + email + " (ID: " + savedUser.getId() + ")");
            System.out.println("Default Super Admin Password: " + plainPassword + " (CHANGE THIS IN PRODUCTION!)");
            
        } catch (Exception e) {
            System.out.println("Failed to create Super Admin: " + e.getMessage());
        }
    }
    
    
    private void createSampleUsers() {
        
      
        String[][] sampleUsers = {
            {"John Doe", "john@agileforge.com", "User@123"},
            {"Jane Smith", "jane@agileforge.com", "User@123"},
            {"Mike Johnson", "mike@agileforge.com", "User@123"},
            {"Sarah Wilson", "sarah@agileforge.com", "User@123"},
            {"Admin User", "admin@agileforge.com", "Admin@123"}
        };
        
        for (int i = 0; i < sampleUsers.length; i++) {
            String name = sampleUsers[i][0];
            String email = sampleUsers[i][1];
            String password = sampleUsers[i][2];
            
            try {
               
                Optional<User> existingUser = userRepository.findByEmail(new Email(email));
                
                if (existingUser.isPresent()) {
                    continue; 
                }
                
                
                String encodedPassword = passwordEncoder.encode(password);
                
               
                User user = new User(
                    new Email(email),
                    new Password(password),
                    name,
                    AuthProvider.LOCAL
                );
                
               
                user.setEncodedPassword(encodedPassword);
                
                
                if (email.contains("admin")) {
                    user.setRole(SystemRole.ADMIN);
                } else {
                    user.setRole(SystemRole.USER);
                }
                
                user.setActive(true);
                user.setEmailVerified(true); 
                
               
                if (Math.random() < 0.2 && !email.contains("admin")) {
                    user.setActive(false);
                }
                
                User savedUser = userRepository.save(user);
                System.out.println("Created Sample User: " + email + " (ID: " + savedUser.getId() + 
                    ", Active: " + savedUser.isActive() + ", Role: " + savedUser.getRole() + ")");
                
            } catch (Exception e) {
                System.out.println("Failed to create sample user " + email + ": " + e.getMessage());
            }
        }
    }
}