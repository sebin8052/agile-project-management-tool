package com.agileforge.infrastructure.configuration;

import java.util.Arrays;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.agileforge.infrastructure.adapters.security.CustomUserDetailsService;
import com.agileforge.infrastructure.adapters.security.JwtAuthenticationEntryPoint;
import com.agileforge.infrastructure.adapters.security.JwtAuthenticationFilter;


@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfiguration {


    private final CustomUserDetailsService userDetailsService;
    private final JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint;
    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    
 
    public SecurityConfiguration(
            CustomUserDetailsService userDetailsService,
            JwtAuthenticationEntryPoint jwtAuthenticationEntryPoint,
            JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.userDetailsService = userDetailsService;
        this.jwtAuthenticationEntryPoint = jwtAuthenticationEntryPoint;
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12); 
    }
    

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider authProvider = new DaoAuthenticationProvider();
        authProvider.setUserDetailsService(userDetailsService);
        authProvider.setPasswordEncoder(passwordEncoder());
        authProvider.setHideUserNotFoundExceptions(false); 
        return authProvider;
    }
    

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
    

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        
      
        configuration.setAllowedOriginPatterns(Arrays.asList(
            "http://localhost:*",      
            "https://localhost:*",     
            "http://127.0.0.1:*",     
            "https://127.0.0.1:*",    
            "https://*.agileforge.com", 
            "https://agileforge.com"   
        ));
        
        
        configuration.setAllowedMethods(Arrays.asList(
            "GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"
        ));
        
        
        configuration.setAllowedHeaders(Arrays.asList(
            "Authorization", 
            "Content-Type", 
            "X-Requested-With", 
            "Accept", 
            "Origin", 
            "Access-Control-Request-Method",
            "Access-Control-Request-Headers",
            "X-CSRF-Token"
        ));
        
      
        configuration.setExposedHeaders(Arrays.asList(
            "Authorization", 
            "X-Total-Count",
            "X-Pagination-Page",
            "X-Pagination-Limit"
        ));
        
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L); 
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }


    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
           
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            
          
            .csrf(csrf -> csrf.disable())
            
            
            .formLogin(form -> form.disable())
            .httpBasic(basic -> basic.disable())
            
           
            .exceptionHandling(exception -> 
                exception.authenticationEntryPoint(jwtAuthenticationEntryPoint)
            )
            
           
            .sessionManagement(session -> 
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            
            
            .authorizeHttpRequests(authz -> authz
                
             
                .requestMatchers("/api/auth/health", "/actuator/health").permitAll()
                .requestMatchers("/api/docs/**", "/api-docs/**").permitAll()
                .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()
                
                
                .requestMatchers("/api/auth/register").permitAll()
                .requestMatchers("/api/auth/login").permitAll()
                .requestMatchers("/api/auth/verify-email").permitAll()
                .requestMatchers("/api/auth/forgot-password").permitAll()
                .requestMatchers("/api/auth/reset-password").permitAll()
                .requestMatchers("/api/auth/refresh-token").permitAll()
                .requestMatchers("/api/auth/google").permitAll()
                .requestMatchers("/api/auth/logout").permitAll()
                
               
            
                .requestMatchers("/api/debug/**").permitAll()
               
                .requestMatchers("/api/public/**").permitAll()
                
               
                .requestMatchers("/h2-console/**").permitAll()
                .requestMatchers("/error").permitAll()
                
         
                .requestMatchers("/api/user/**").hasAnyRole("USER", "ADMIN", "SUPER_ADMIN")
                .requestMatchers("/api/profile/**").hasAnyRole("USER", "ADMIN", "SUPER_ADMIN")
                
             
                .requestMatchers("/api/workspace/*/members").hasAnyRole("USER", "ADMIN", "SUPER_ADMIN")
                .requestMatchers("/api/workspace/*/projects").hasAnyRole("USER", "ADMIN", "SUPER_ADMIN")
                .requestMatchers("/api/workspace/create").hasAnyRole("ADMIN", "SUPER_ADMIN")
                .requestMatchers("/api/workspace/*/admin/**").hasAnyRole("ADMIN", "SUPER_ADMIN")
                
               
                .requestMatchers("/api/project/**").hasAnyRole("USER", "ADMIN", "SUPER_ADMIN")
                

                .requestMatchers("/api/admin/**").hasRole("SUPER_ADMIN")
                
                
                
                .requestMatchers("/api/super-admin/**").hasRole("SUPER_ADMIN")
                .requestMatchers("/api/system/**").hasRole("SUPER_ADMIN")
                
               
                .anyRequest().authenticated()
            );

        
        http.authenticationProvider(authenticationProvider());

        
        http.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}