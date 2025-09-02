package com.agileforge.application.ports.services;


public interface GoogleTokenVerifier {
    
   
    GoogleUserInfo verifyToken(String idToken);
}
