package com.agileforge.domain.exceptions;

public class DomainException extends RuntimeException {
	
	public DomainException(String message) {
		super(message);
	}
	
	

	public DomainException(String message , Throwable cause) {
		
		super(message,cause);
	}
	
	
	public DomainException(Throwable cause) {
		super(cause);
	}
	
	
	
	 public String getUserFriendlyMessage() {
	        return getMessage(); 
	    }

	 

	 public String getErrorCategory() {
	        return "DOMAIN_ERROR";
	    }
	 
	 

	 public String getErrorCode() {
	        return this.getClass().getSimpleName().toUpperCase();
	    }
	 
	 

	 public boolean isRecoverable() {
	        return true;
	    }
	 
	 

	 public String getSuggestedAction() {
	        return "Please correct the input and try again";
	    }
	 
	 
	 public ErrorSeverity getSeverity() {
	        return ErrorSeverity.MEDIUM; // Default severity for domain exceptions
	    }
	 
	 

	 @Override
	    public String toString() {
	        return String.format("%s: %s [Category: %s, Code: %s, Recoverable: %s]",
	            getClass().getSimpleName(),
	            getMessage(),
	            getErrorCategory(),
	            getErrorCode(),
	            isRecoverable()
	        );
	    }
	 
	 

	 public enum ErrorSeverity {
	        LOW("Low", 1),
	        MEDIUM("Medium", 2), 
	        HIGH("High", 3),
	        CRITICAL("Critical", 4);
	        
	        private final String displayName;
	        private final int level;
	        
	        ErrorSeverity(String displayName, int level) {
	            this.displayName = displayName;
	            this.level = level;
	        }
	        
	        public String getDisplayName() { return displayName; }
	        public int getLevel() { return level; }
	        
	        public boolean isHigherThan(ErrorSeverity other) {
	            return this.level > other.level;
	        }
	    }
}
