package com.agileforge.domain.exceptions;

public class InvalidTokenException  extends DomainException{
	
	
	
	private final String tokenType;
	
	private final String failureReason;
	
	
	public InvalidTokenException(String message) {
		
		super(message);
		this.tokenType= "UNKNOWN";
		this.failureReason=message;
	}
	
	
	

	public InvalidTokenException(String message , String tokenType) {
		super(message);
		
		this.tokenType=tokenType !=null ? tokenType : "UNKNOWN";
		
		this.failureReason =message;
	}
	
	

	public InvalidTokenException(String message, String tokenType, String failureReason) {
        super(message);
        this.tokenType = tokenType != null ? tokenType : "UNKNOWN";
        this.failureReason = failureReason != null ? failureReason : message;
    }
	
	
	

	public InvalidTokenException(String message, String tokenType, Throwable cause) {
        super(message, cause);
        this.tokenType = tokenType != null ? tokenType : "UNKNOWN";
        this.failureReason = cause != null ? cause.getMessage() : message;
    }
	

	public String getTokenType() {
        return tokenType;
    }

	

	public String getFailureReason() {
        return failureReason;
    }
	
	

	@Override
    public String getErrorCategory() {
        return "TOKEN_VALIDATION_ERROR";
    }
	
	

	@Override
    public ErrorSeverity getSeverity() {
        return ErrorSeverity.HIGH; 
    }
	
	
	

	@Override
    public boolean isRecoverable() {

        return failureReason != null && 
               (failureReason.toLowerCase().contains("expired") || 
                failureReason.toLowerCase().contains("refresh"));
    }
	

	@Override
    public String getSuggestedAction() {
        if (failureReason.toLowerCase().contains("expired")) {
            return "Token has expired. Please refresh your session or log in again";
        } else if (failureReason.toLowerCase().contains("revoked")) {
            return "Token has been revoked. Please log in again";
        } else if (failureReason.toLowerCase().contains("malformed")) {
            return "Invalid token format. Please log in again";
        } else {
            return "Token validation failed. Please log in again";
        }
    }
	
	
	

	public static InvalidTokenException expired(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token has expired",
            tokenType,
            "EXPIRED"
        );
    }
	
	

	public static InvalidTokenException revoked(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token has been revoked",
            tokenType,
            "REVOKED"
        );
    }
	
	

	public static InvalidTokenException malformed(String tokenType) {
        return new InvalidTokenException(
            "Invalid " + tokenType + " token format",
            tokenType,
            "MALFORMED"
        );
    }
	

	public static InvalidTokenException invalidSignature(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token signature is invalid",
            tokenType,
            "INVALID_SIGNATURE"
        );
    }
	
	

	public static InvalidTokenException notFound(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token not found or does not exist",
            tokenType,
            "NOT_FOUND"
        );
    }
	
	

	public static InvalidTokenException ownershipMismatch(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token does not belong to the requesting user",
            tokenType,
            "OWNERSHIP_MISMATCH"
        );
    }
    
	

	public static InvalidTokenException alreadyUsed(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token has already been used",
            tokenType,
            "ALREADY_USED"
        );
    }
	
	

	public static InvalidTokenException insufficientPermissions(String tokenType) {
        return new InvalidTokenException(
            tokenType + " token does not have required permissions",
            tokenType,
            "INSUFFICIENT_PERMISSIONS"
        );
    }
	

	public static InvalidTokenException invalidIssuer(String tokenType, String expectedIssuer) {
        return new InvalidTokenException(
            String.format("%s token issued by invalid authority (expected: %s)", 
                         tokenType, expectedIssuer),
            tokenType,
            "INVALID_ISSUER"
        );
    }
	
	
	//invalid audience 
	public static InvalidTokenException invalidAudience(String tokenType, String expectedAudience) {
        return new InvalidTokenException(
            String.format("%s token not intended for this audience (expected: %s)", 
                         tokenType, expectedAudience),
            tokenType,
            "INVALID_AUDIENCE"
        );
    }
	
	

    public static class AccessToken {
        public static InvalidTokenException expired() {
            return InvalidTokenException.expired("ACCESS");
        }
        
        public static InvalidTokenException malformed() {
            return InvalidTokenException.malformed("ACCESS");
        }
        
        public static InvalidTokenException invalidSignature() {
            return InvalidTokenException.invalidSignature("ACCESS");
        }
    }

    public static class RefreshToken {
        public static InvalidTokenException expired() {
            return InvalidTokenException.expired("REFRESH");
        }
        
        public static InvalidTokenException revoked() {
            return InvalidTokenException.revoked("REFRESH");
        }
        
        public static InvalidTokenException alreadyUsed() {
            return InvalidTokenException.alreadyUsed("REFRESH");
        }
    }
    

    public static class EmailVerification {
        public static InvalidTokenException expired() {
            return InvalidTokenException.expired("EMAIL_VERIFICATION");
        }
        
        public static InvalidTokenException notFound() {
            return InvalidTokenException.notFound("EMAIL_VERIFICATION");
        }
        
        public static InvalidTokenException alreadyUsed() {
            return InvalidTokenException.alreadyUsed("EMAIL_VERIFICATION");
        }
    }
    

    public static class PasswordReset {
        public static InvalidTokenException expired() {
            return InvalidTokenException.expired("PASSWORD_RESET");
        }
        
        public static InvalidTokenException notFound() {
            return InvalidTokenException.notFound("PASSWORD_RESET");
        }
        
        public static InvalidTokenException alreadyUsed() {
            return InvalidTokenException.alreadyUsed("PASSWORD_RESET");
        }
    }
}
