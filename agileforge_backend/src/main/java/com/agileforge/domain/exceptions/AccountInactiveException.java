package com.agileforge.domain.exceptions;

public class AccountInactiveException extends DomainException {

	
	public AccountInactiveException(String message) {
		super(message);
	}
	
	
	
	public AccountInactiveException(String message, Throwable cause) {
		super(message,cause);
	}
	
	
	public AccountInactiveException(String message, String userEmail, String deactivationReason) {
        super(String.format("%s | User: %s | Reason: %s", message, userEmail, deactivationReason));
    }
	

	public static AccountInactiveException adminBlocked(String userEmail) {
        return new AccountInactiveException(
            "Account has been deactivated by administrator", 
            userEmail, 
            "Admin Block"
        );
    }
	

	public static AccountInactiveException expired(String userEmail) {
        return new AccountInactiveException(
            "Account has expired and needs renewal", 
            userEmail, 
            "Expiration"
        );
    }
	
	

	  public static AccountInactiveException securitySuspension(String userEmail) {
	        return new AccountInactiveException(
	            "Account temporarily suspended for security reasons", 
	            userEmail, 
	            "Security Suspension"
	        );
	    }
	  
	  

	  public static AccountInactiveException emailNotVerified(String userEmail) {
	        return new AccountInactiveException(
	            "Account is inactive until email address is verified", 
	            userEmail, 
	            "Email Verification Required"
	        );
	    }
	

	  public static AccountInactiveException paymentIssue(String userEmail) {
	        return new AccountInactiveException(
	            "Account deactivated due to payment issues", 
	            userEmail, 
	            "Payment Problem"
	        );
	    }
	
	  

	  public static AccountInactiveException userRequested(String userEmail) {
	        return new AccountInactiveException(
	            "Account deactivated at user's request", 
	            userEmail, 
	            "User Request"
	        );
	    }
	  
	  
 
	  public static AccountInactiveException generic(String userEmail) {
	        return new AccountInactiveException(
	            "Account is currently inactive", 
	            userEmail, 
	            "Inactive Status"
	        );
	    }
	
}
