package com.agileforge.domain.exceptions;

public class UserNotFoundException extends DomainException{
	
	
	private final String userIdentifier; 
	
	
	public UserNotFoundException(String message) {
		
		super(message);
		
		this.userIdentifier=null;
	}
	
	

	public UserNotFoundException(String message, String userIdentifier) {
        super(message);
        this.userIdentifier = userIdentifier;
    }
	
	

	public UserNotFoundException(String message, String userIdentifier, Throwable cause) {
        super(message, cause);
        this.userIdentifier = userIdentifier;
    }
	
	

	public String getUserIdentifier() {
        return userIdentifier;
    }
	
	
	
	 @Override
	    public boolean isRecoverable() {
	        return false;
	    }
	
	 

	 @Override
	    public String getSuggestedAction() {
	        return "Please verify the user information or create a new account if needed";
	    }
	 

	 @Override
	    public String getErrorCategory() {
	        return "USER_LOOKUP_ERROR";
	    }
	    
	 //typically a low level error 
	 @Override
	    public ErrorSeverity getSeverity() {
	        return ErrorSeverity.LOW; 
	    }


	 public static UserNotFoundException byEmail(String email) {
	        return new UserNotFoundException(
	            "User not found with email address: " + email, 
	            email
	        );
	    } 
	 
	 

	 public static UserNotFoundException byId(Long userId) {
	        return new UserNotFoundException(
	            "User not found with ID: " + userId, 
	            userId.toString()
	        );
	    }
	 

	 public static UserNotFoundException byToken(String tokenType) {
	        return new UserNotFoundException(
	            "User not found for " + tokenType + " token",
	            tokenType
	        );
	    } 
	 
	 

	 public static UserNotFoundException secureNotFound() {
	        return new UserNotFoundException(
	            "Invalid credentials provided"
	        );
	    }
	 

	
	 
	 public static UserNotFoundException forAdmin(String userIdentifier) {
	        return new UserNotFoundException(
	            "User account does not exist in the system",
	            userIdentifier
	        );
	    }
	     
	
	 public static UserNotFoundException deleted(String userIdentifier) {
	        return new UserNotFoundException(
	            "User account has been deleted and is no longer available",
	            userIdentifier
	        );
	    }
}
