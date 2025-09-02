package com.agileforge.infrastructure.adapters.security;

import com.agileforge.application.ports.services.GoogleTokenVerifier;
import com.agileforge.application.ports.services.GoogleUserInfo;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import com.google.api.client.http.javanet.NetHttpTransport;
import com.google.api.client.json.gson.GsonFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import jakarta.annotation.PostConstruct;

import java.util.Collections;


@Service
public class GoogleTokenVerifierImpl implements GoogleTokenVerifier {
    
    @Value("${google.oauth.client-id}")
    private String googleClientId;
    
    private GoogleIdTokenVerifier verifier;
    

    @PostConstruct
    public void initializeVerifier() {
        System.out.println(" Initializing Google verifier with client ID: " + 
                          googleClientId.substring(0, 10) + "...");
        
        this.verifier = new GoogleIdTokenVerifier.Builder(
            new NetHttpTransport(),
            new GsonFactory()
        )
        .setAudience(Collections.singletonList(googleClientId))
        .build();
        
        System.out.println(" Google verifier initialized successfully");
    }
    

    @Override
    public GoogleUserInfo verifyToken(String idToken) {
        try {
            System.out.println(" Verifying Google ID token...");
            

            GoogleIdToken googleIdToken = verifier.verify(idToken);
            
            if (googleIdToken == null) {
                System.err.println(" Google token verification failed - token is invalid");
                throw new RuntimeException("Invalid Google ID token");
            }
            

            GoogleIdToken.Payload payload = googleIdToken.getPayload();
            
            String email = payload.getEmail();
            String name = (String) payload.get("name");
            String googleId = payload.getSubject();
            String pictureUrl = (String) payload.get("picture");
            boolean emailVerified = payload.getEmailVerified();
            
            System.out.println(" Google token verified successfully for user: " + email);
            

            if (email == null || name == null) {
                throw new RuntimeException("Missing required user information from Google");
            }
            
            return new GoogleUserInfo(email, name, googleId, pictureUrl, emailVerified);
            
        } catch (Exception e) {
            System.err.println(" Google token verification failed: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to verify Google token: " + e.getMessage(), e);
        }
    }
}