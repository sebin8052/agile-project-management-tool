package com.agileforge.domain.enums;

public enum AuthProvider {

	LOCAL("Email & Password", "Traditional email and password authentication", true, 
			true, 
			false
	),

	GOOGLE("Google", "Sign in with your Google account", false, 
			false, 
			true
	), GITHUB("GitHub", "Sign in with your GitHub account", false, 
			false, 
			true
	);


	private final String displayName; 
	private final String description; 
	private final boolean requiresEmailVerification; 
	private final boolean requiresPassword; 
	private final boolean isOAuthProvider; 


	AuthProvider(String displayName, String description, boolean requiresEmailVerification, boolean requiresPassword,
			boolean isOAuthProvider) {
		this.displayName = displayName;
		this.description = description;
		this.requiresEmailVerification = requiresEmailVerification;
		this.requiresPassword = requiresPassword;
		this.isOAuthProvider = isOAuthProvider;
	}


	public String getDisplayName() {
		return displayName;
	}

	public String getDescription() {
		return description;
	}

	public boolean requiresEmailVerification() {
		return requiresEmailVerification;
	}

	public boolean requiresPassword() {
		return requiresPassword;
	}

	public boolean isOAuthProvider() {
		return isOAuthProvider;
	}


	public boolean needsManualEmailVerification() {
		return this.requiresEmailVerification;
	}


	public boolean needsPasswordValidation() {
		return this.requiresPassword;
	}


	public String getIconClass() {
		switch (this) {
		case LOCAL:
			return "fa-envelope"; 
		case GOOGLE:
			return "fab fa-google"; 
		case GITHUB:
			return "fab fa-github"; 

		default:
			return "fa-user"; 
		}
	}


	public String getThemeColor() {
		switch (this) {
		case LOCAL:
			return "#6c757d"; 
		case GOOGLE:
			return "#4285f4";
		case GITHUB:
			return "#333333"; 

		default:
			return "#6c757d";
		}
	}


	public String[] getOAuthScopes() {
		switch (this) {
		case GOOGLE:
			return new String[] { "openid", "profile", "email" };
		case GITHUB:
			return new String[] { "user:email", "read:user" };
		case LOCAL:
		default:
			return new String[] {}; 
		}
	}


	 public static AuthProvider[] getOAuthProviders() {
	        return new AuthProvider[]{GOOGLE, GITHUB};
	    }
	
	

	 public static AuthProvider[] getEmailVerificationProviders() {
	        return new AuthProvider[]{LOCAL};
	    }
	 
	 

	 public static boolean isValidProvider(String providerName) {
	        if (providerName == null) return false;
	        
	        try {
	            valueOf(providerName.toUpperCase());
	            return true;
	        } catch (IllegalArgumentException e) {
	            return false;
	        }
	    }
	
	

	 public static AuthProvider fromString(String providerName) {
	        if (providerName == null || providerName.trim().isEmpty()) {
	            return LOCAL;
	        }
	        
	        try {
	            return valueOf(providerName.toUpperCase().trim());
	        } catch (IllegalArgumentException e) {
	            throw new IllegalArgumentException("Unknown auth provider: " + providerName + 
	                ". Valid providers are: LOCAL, GOOGLE, GITHUB");
	        }
	    }
	
	 

	 @Override
	    public String toString() {
	        return displayName + (isOAuthProvider ? " (OAuth)" : " (Local)");
	    }
	
	 
	 
	 
	 
	 
	 
	 
	 
}
