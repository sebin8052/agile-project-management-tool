package com.agileforge.infrastructure.adapters.web.controllers;

import com.agileforge.application.usecases.auth.*;
import com.agileforge.application.dto.requests.*;
import com.agileforge.application.dto.responses.*;
import com.agileforge.infrastructure.adapters.web.dto.requests.*;
import com.agileforge.infrastructure.adapters.web.dto.responses.*;
import com.agileforge.infrastructure.adapters.web.mappers.AuthWebMapper;


import java.util.Collection;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;


@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") 
public class AuthController {
    

    private final RegisterUserUseCase registerUserUseCase;
    private final LoginUserUseCase loginUserUseCase;
    private final VerifyEmailUseCase verifyEmailUseCase;
    private final ForgotPasswordUseCase forgotPasswordUseCase;
    private final ResetPasswordUseCase resetPasswordUseCase;
    private final RefreshTokenUseCase refreshTokenUseCase;
    private final LogoutUserUseCase logoutUserUseCase;
    private final GoogleAuthUseCase googleAuthUseCase;
    private final ResendVerificationEmailUseCase resendVerificationEmailUseCase;
    
    

    private final AuthWebMapper authWebMapper;
    
  
    public AuthController(RegisterUserUseCase registerUserUseCase,
                         LoginUserUseCase loginUserUseCase,
                         VerifyEmailUseCase verifyEmailUseCase,
                         ForgotPasswordUseCase forgotPasswordUseCase,
                         ResetPasswordUseCase resetPasswordUseCase,
                         RefreshTokenUseCase refreshTokenUseCase,
                         LogoutUserUseCase logoutUserUseCase,
                         AuthWebMapper authWebMapper,GoogleAuthUseCase googleAuthUseCase ,
                         ResendVerificationEmailUseCase resendVerificationEmailUseCase
                         ) {
        this.registerUserUseCase = registerUserUseCase;
        this.loginUserUseCase = loginUserUseCase;
        this.verifyEmailUseCase = verifyEmailUseCase;
        this.forgotPasswordUseCase = forgotPasswordUseCase;
        this.resetPasswordUseCase = resetPasswordUseCase;
        this.refreshTokenUseCase = refreshTokenUseCase;
        this.logoutUserUseCase = logoutUserUseCase;
        this.authWebMapper = authWebMapper;
        this.googleAuthUseCase=googleAuthUseCase;
        this.resendVerificationEmailUseCase=resendVerificationEmailUseCase;
       
    }
    
   
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<UserWebResponse>> register(
            @Valid @RequestBody RegisterUserWebRequest webRequest) {
        
        try {
            System.out.println("Registration request received for: " + webRequest.getEmail());
            
           
            RegisterUserRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            
            
            UserResponse applicationResponse = registerUserUseCase.execute(applicationRequest);
            
            
            UserWebResponse webResponse = authWebMapper.toWebResponse(applicationResponse);
            
            
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponse.success("User registered successfully! Please check your email for verification.", webResponse));
                    
        } catch (RuntimeException e) {
            System.err.println(" Registration failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            System.err.println(" Unexpected registration error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Registration failed. Please try again."));
        }
    }
    
   
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginWebResponse>> login(
            @Valid @RequestBody LoginUserWebRequest webRequest) {
        
        try {
            System.out.println(" Login request received for: " + webRequest.getEmail());
            
          
            LoginUserRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            

            LoginResponse applicationResponse = loginUserUseCase.execute(applicationRequest);
            

            LoginWebResponse webResponse = authWebMapper.toWebResponse(applicationResponse);
            

            return ResponseEntity.ok(
                    ApiResponse.success("Login successful!", webResponse));
                    
        } catch (RuntimeException e) {
            System.err.println(" Login failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            System.err.println(" Unexpected login error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Login failed. Please try again."));
        }
    }
    
   
    @GetMapping("/verify-email")
    public ResponseEntity<ApiResponse<String>> verifyEmail(@RequestParam("token") String token) {
        
        try {
            System.out.println(" Email verification request received with token: " + token.substring(0, 8) + "...");
            

            VerifyEmailRequest applicationRequest = new VerifyEmailRequest(token);
            

            SimpleSuccessResponse applicationResponse = verifyEmailUseCase.execute(applicationRequest);
            

            if (applicationResponse.isSuccess()) {
                return ResponseEntity.ok(
                        ApiResponse.success(applicationResponse.getMessage()));
            } else {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error(applicationResponse.getMessage()));
            }
            
        } catch (RuntimeException e) {
            System.err.println(" Email verification failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            System.err.println(" Unexpected email verification error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Email verification failed. Please try again."));
        }
    }
    
    
    @PostMapping("/forgot-password")
    public ResponseEntity<ApiResponse<String>> forgotPassword(
            @Valid @RequestBody ForgotPasswordWebRequest webRequest) {
        
        try {
            System.out.println(" Password reset requested for: " + webRequest.getEmail());
            

            ForgotPasswordRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            

            SimpleSuccessResponse applicationResponse = forgotPasswordUseCase.execute(applicationRequest);
            

            return ResponseEntity.ok(
                    ApiResponse.success(applicationResponse.getMessage()));
                    
        } catch (Exception e) {
            System.err.println(" Forgot password error: " + e.getMessage());
            // Always return success for security (don't reveal if email exists)
            return ResponseEntity.ok(
                    ApiResponse.success("If an account with that email exists, you will receive a password reset link shortly."));
        }
    }
    
   
    @PostMapping("/reset-password")
    public ResponseEntity<ApiResponse<String>> resetPassword(
            @Valid @RequestBody ResetPasswordWebRequest webRequest) {
        
        try {
            System.out.println(" Password reset completion requested");
            

            ResetPasswordRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            

            SimpleSuccessResponse applicationResponse = resetPasswordUseCase.execute(applicationRequest);
            

            return ResponseEntity.ok(
                    ApiResponse.success(applicationResponse.getMessage()));
                    
        } catch (RuntimeException e) {
            System.err.println(" Password reset failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            System.err.println(" Unexpected password reset error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Password reset failed. Please try again."));
        }
    }
    
    
    @PostMapping("/refresh-token")
    public ResponseEntity<ApiResponse<LoginWebResponse>> refreshToken(
            @Valid @RequestBody RefreshTokenWebRequest webRequest) {
        
        try {
            System.out.println("Token refresh requested");
            

            RefreshTokenRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            

            LoginResponse applicationResponse = refreshTokenUseCase.execute(applicationRequest);
            

            LoginWebResponse webResponse = authWebMapper.toWebResponse(applicationResponse);
            

            return ResponseEntity.ok(
                    ApiResponse.success("Token refreshed successfully!", webResponse));
                    
        } catch (RuntimeException e) {
            System.err.println(" Token refresh failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            System.err.println(" Unexpected token refresh error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Token refresh failed. Please try again."));
        }
    }
    
    
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<String>> logout(
            @Valid @RequestBody RefreshTokenWebRequest webRequest) {
        
        try {
            System.out.println(" Logout requested");
            

            RefreshTokenRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            

            SimpleSuccessResponse applicationResponse = logoutUserUseCase.execute(applicationRequest);
            

            return ResponseEntity.ok(
                    ApiResponse.success(applicationResponse.getMessage()));
                    
        } catch (Exception e) {
            System.err.println(" Logout error: " + e.getMessage());

            return ResponseEntity.ok(
                    ApiResponse.success("Logged out successfully"));
        }
    }
    
    
    @PostMapping("/google")
    public ResponseEntity<ApiResponse<LoginWebResponse>> googleAuth(
            @Valid @RequestBody GoogleAuthWebRequest webRequest) {
        
        try {
            System.out.println(" Google authentication request received");
            

            GoogleAuthRequest applicationRequest = authWebMapper.toApplicationRequest(webRequest);
            
 
            LoginResponse applicationResponse = googleAuthUseCase.execute(applicationRequest);
            

            LoginWebResponse webResponse = authWebMapper.toWebResponse(applicationResponse);
            

            return ResponseEntity.ok(
                    ApiResponse.success("Google authentication successful!", webResponse));
                    
        } catch (RuntimeException e) {
            System.err.println(" Google authentication failed: " + e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            System.err.println(" Unexpected Google auth error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Google authentication failed. Please try again."));
        }
    }
    
    
    
    
    
    
 
    
    
  
    @GetMapping("/health")
    public ResponseEntity<ApiResponse<String>> healthCheck() {
        return ResponseEntity.ok(
                ApiResponse.success("Auth service is running!", "healthy"));
    }
    
   


    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<Object>> getAuthenticatedUserProfile() {
        try {

            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            
            if (authentication == null || !authentication.isAuthenticated()) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                        .body(ApiResponse.error("No authenticated user found"));
            }
            

            String userEmail = authentication.getName();
            Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities(); 
            

            var userProfile = new Object() {
                public final String email = userEmail;
                public final String roles = authorities.toString();
                public final String authenticationType = authentication.getClass().getSimpleName();
                public final boolean isAuthenticated = authentication.isAuthenticated();
                public final String message = "JWT Authentication is working! SecurityContext populated successfully.";
                public final String timestamp = java.time.LocalDateTime.now().toString();
            };
            
            System.out.println(" Profile endpoint accessed by: " + userEmail + " with roles: " + authorities);
            
            return ResponseEntity.ok(
                    ApiResponse.success("User profile retrieved successfully", userProfile));
                    
        } catch (Exception e) {
            System.err.println(" Error in profile endpoint: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Failed to get user profile: " + e.getMessage()));
        }
    }
    
    
    
//  @PostMapping("/resend-verification")
//  public ResponseEntity<ApiResponse<SimpleSuccessResponse>> resendVerificationEmail(
//          @Valid @RequestBody ResendVerificationEmailRequest request) {
//      
//      System.out.println(" Resend verification email request received");
//      
//      try {
//          SimpleSuccessResponse response = resendVerificationEmailUseCase.execute(request);
//          
//          System.out.println("Resend verification email processed");
//          
//          return ResponseEntity.ok(
//              ApiResponse.success("Verification email processing completed", response)
//          );
//          
//      } catch (Exception e) {
//          System.out.println(" Resend verification email failed: " + e.getMessage());
//          
//          //  SECURITY: Always return success for resend verification
//          // to prevent email enumeration attacks
//          SimpleSuccessResponse securityResponse = SimpleSuccessResponse.success(
//              "If an account with this email exists and is not yet verified, " +
//              "a new verification email has been sent."
//          );
//          
//          return ResponseEntity.ok(
//              ApiResponse.success("Verification email processing completed", securityResponse)
//          );
//      }
//  }
  
  
  
  
  
}