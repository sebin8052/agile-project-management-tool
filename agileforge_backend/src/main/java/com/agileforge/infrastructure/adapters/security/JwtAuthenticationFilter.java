package com.agileforge.infrastructure.adapters.security;

import com.agileforge.application.ports.services.JwtTokenService;
import com.agileforge.application.ports.repositories.UserRepositoryPort;
import com.agileforge.domain.entities.User;
import com.agileforge.domain.valueobjects.Email;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    
    private final JwtTokenService jwtTokenService;
    private final UserRepositoryPort userRepository;
    private final ObjectMapper objectMapper;
    
    public JwtAuthenticationFilter(JwtTokenService jwtTokenService,
                                  UserRepositoryPort userRepository) {
        this.jwtTokenService = jwtTokenService;
        this.userRepository = userRepository;
        this.objectMapper = new ObjectMapper();
    }
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                   HttpServletResponse response, 
                                   FilterChain filterChain) throws ServletException, IOException {
        
        try {
            System.out.println(" JWT Filter processing: " + request.getRequestURI());
            

            String token = extractTokenFromRequest(request);
            

            if (token == null) {
                System.out.println(" No token found for: " + request.getRequestURI());
                filterChain.doFilter(request, response);
                return;
            }
            
            System.out.println(" Token found, validating...");
            

            if (!jwtTokenService.validateAccessToken(token)) {
                System.out.println(" Token validation failed");
                sendErrorResponse(response, HttpServletResponse.SC_UNAUTHORIZED, 
                                "Invalid or expired token", request.getRequestURI());
                return;
            }
            

            String userEmail = jwtTokenService.extractEmailFromToken(token);
            String userRole = jwtTokenService.extractRoleFromToken(token);
            
            System.out.println(" Token valid for user: " + userEmail + " with role: " + userRole);
            

            Email email = new Email(userEmail);
            Optional<User> userOptional = userRepository.findByEmail(email);
            
            if (userOptional.isEmpty()) {
                System.out.println(" User not found in database: " + userEmail);
                sendErrorResponse(response, HttpServletResponse.SC_UNAUTHORIZED, 
                                "User not found", request.getRequestURI());
                return;
            }
            
            User user = userOptional.get();
            

            if (!user.isActive()) {
                System.out.println(" User account is inactive: " + userEmail);
                sendErrorResponse(response, HttpServletResponse.SC_FORBIDDEN, 
                                "Account has been deactivated", request.getRequestURI());
                return;
            }
            

            List<SimpleGrantedAuthority> authorities = List.of(
                new SimpleGrantedAuthority("ROLE_" + userRole)
            );
            
            UsernamePasswordAuthenticationToken authentication = 
                new UsernamePasswordAuthenticationToken(userEmail, null, authorities);
            

            authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
            

            SecurityContextHolder.getContext().setAuthentication(authentication);
            
            System.out.println(" JWT Authentication successful for user: " + userEmail);
            
        } catch (Exception e) {
            System.err.println(" JWT Authentication failed: " + e.getMessage());
            e.printStackTrace();
            

            SecurityContextHolder.clearContext();
            
            sendErrorResponse(response, HttpServletResponse.SC_UNAUTHORIZED, 
                            "Authentication failed: " + e.getMessage(), request.getRequestURI());
            return;
        }
        

        filterChain.doFilter(request, response);
    }
    
    private String extractTokenFromRequest(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");
        
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            return authHeader.substring(7);
        }
        
        return null;
    }
    
    private void sendErrorResponse(HttpServletResponse response, int status, 
                                  String message, String path) throws IOException {
        
        response.setStatus(status);
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        Map<String, Object> errorBody = new HashMap<>();
        errorBody.put("timestamp", LocalDateTime.now().toString());
        errorBody.put("status", status);
        errorBody.put("error", status == 401 ? "Unauthorized" : "Forbidden");
        errorBody.put("message", message);
        errorBody.put("path", path);
        
        objectMapper.writeValue(response.getOutputStream(), errorBody);
    }
    

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        
        //  WHITELIST: Only these specific endpoints skip JWT validation
        List<String> publicEndpoints = Arrays.asList(
            "/api/",
            "/api/health", 
            "/api/docs",
            "/api/auth/register",
            "/api/auth/login",
            "/api/auth/google", 
            "/api/auth/verify-email",
            "/api/auth/forgot-password",
            "/api/auth/reset-password", 
            "/api/auth/refresh-token",
            "/api/auth/logout",
            "/api/auth/health",
            "/api/debug/test-email",         
            "/api/debug/email-service-info"  
        );
        
        boolean shouldSkip = publicEndpoints.contains(path);
        System.out.println("🔍 Filter check - Path: " + path + " | Skip: " + shouldSkip);
        
        return shouldSkip;
    }
}