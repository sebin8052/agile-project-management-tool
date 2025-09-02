package com.agileforge.application.ports.services;


public interface PasswordEncoder {
    

    String encode(String rawPassword);
    

    boolean matches(String rawPassword, String encodedPassword);
    
 
    
    boolean upgradeEncoding(String encodedPassword);
}