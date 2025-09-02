package com.agileforge.domain.valueobjects;

import com.agileforge.domain.exceptions.InvalidEmailException;

import java.util.Objects;
import java.util.regex.Pattern;


public final class Email {
    

    private static final Pattern EMAIL_PATTERN = Pattern.compile(
        "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
    );
    

    private final String value;
    

    public Email(String emailAddress) {

        if (emailAddress == null || emailAddress.trim().isEmpty()) {
            throw new InvalidEmailException("Email address cannot be null or empty");
        }
        

        String normalizedEmail = emailAddress.trim().toLowerCase();
        

        if (!EMAIL_PATTERN.matcher(normalizedEmail).matches()) {
            throw new InvalidEmailException("Invalid email format: " + emailAddress);
        }
        

        if (normalizedEmail.length() > 254) { 
            throw new InvalidEmailException("Email address too long (max 254 characters)");
        }
        

        this.value = normalizedEmail;
    }
    

    public String getValue() {
        return value;
    }
    

    public String getDomain() {
        int atIndex = value.indexOf('@');
        return atIndex > 0 ? value.substring(atIndex + 1) : "";
    }
    

    public String getLocalPart() {
        int atIndex = value.indexOf('@');
        return atIndex > 0 ? value.substring(0, atIndex) : value;
    }
    

    public boolean belongsToDomain(String domainName) {
        if (domainName == null) return false;
        return getDomain().equalsIgnoreCase(domainName.toLowerCase());
    }
    

    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        
        Email email = (Email) obj;
        return Objects.equals(value, email.value);
    }
    
    @Override
    public int hashCode() {
        return Objects.hash(value);
    }
    

    @Override
    public String toString() {
        return value; 
    }
    

    public static Email of(String emailAddress) {
        return new Email(emailAddress);
    }
    

    public static boolean isValid(String emailAddress) {
        if (emailAddress == null || emailAddress.trim().isEmpty()) {
            return false;
        }
        
        String normalizedEmail = emailAddress.trim().toLowerCase();
        return EMAIL_PATTERN.matcher(normalizedEmail).matches() && 
               normalizedEmail.length() <= 254;
    }
}

