package com.agileforge.domain.exceptions;

public class EmailNotVerifiedException extends DomainException{

	private final String userEmail;  // Email value 
	
	private final boolean canResendVerification;
	
	
	
	public EmailNotVerifiedException(String message) {
		super(message);
		
		this.userEmail= null;
		
		this.canResendVerification=true;
	}
	
	
	

	 public EmailNotVerifiedException(String message, String userEmail) {
	        super(message);
	        this.userEmail = userEmail;
	        this.canResendVerification = true;
	    }
	 
	 

	 public EmailNotVerifiedException(String message, String userEmail, boolean canResendVerification) {
	        super(message);
	        this.userEmail = userEmail;
	        this.canResendVerification = canResendVerification;
	    }
	

	 public EmailNotVerifiedException(String message, String userEmail, Throwable cause) {
	        super(message, cause);
	        this.userEmail = userEmail;
	        this.canResendVerification = true;
	    }

	 

	 public String getUserEmail() {
	        return userEmail;
	    }
	 

	 public boolean canResendVerification() {
	        return canResendVerification;
	    }
	 
	 @Override
	    public boolean isRecoverable() {
	        return true;
	    }
	 
	 @Override
	    public String getSuggestedAction() {
	        if (canResendVerification) {
	            return "Please check your email for verification link, or request a new verification email";
	        } else {
	            return "Please check your email for verification link";
	        }
	    }
	 
	 @Override
	    public String getErrorCategory() {
	        return "EMAIL_VERIFICATION_ERROR";
	    }
	 
	 @Override
	    public ErrorSeverity getSeverity() {
	        return ErrorSeverity.MEDIUM; 
	    }
	 
	
	 public static EmailNotVerifiedException loginBlocked(String email) {
	        return new EmailNotVerifiedException(
	            "Please verify your email address before logging in", 
	            email,
	            true 
	        );
	    }
	 
	 

	 public static EmailNotVerifiedException featureBlocked(String email, String featureName) {
	        return new EmailNotVerifiedException(
	            String.format("Email verification required to access %s", featureName),
	            email,
	            true 
	        );
	    }
	 
	 
	 
	 public static EmailNotVerifiedException passwordResetBlocked(String email) {
	        return new EmailNotVerifiedException(
	            "Email must be verified before requesting password reset",
	            email,
	            true 
	        );
	    }
	 
	 

	 public static EmailNotVerifiedException verificationExpired(String email) {
	        return new EmailNotVerifiedException(
	            "Email verification link has expired. Please request a new verification email",
	            email,
	            true
	        );
	    }
	 
	 
	
	 public static EmailNotVerifiedException verificationPending(String email) {
	        return new EmailNotVerifiedException(
	            "Email verification is pending. Please check your email and click the verification link",
	            email,
	            true 
	        );
	    }
	 
	 

	 public static EmailNotVerifiedException verificationDisabled(String email, String reason) {
	        return new EmailNotVerifiedException(
	            String.format("Email verification required but cannot resend verification: %s", reason),
	            email,
	            false 
	        );
	    }
}

