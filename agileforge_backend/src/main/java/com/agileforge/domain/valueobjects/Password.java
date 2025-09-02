package com.agileforge.domain.valueobjects;

import com.agileforge.domain.exceptions.WeakPasswordException;

import java.util.Objects;
import java.util.regex.Pattern;


public final class Password {
    

    private static final int MIN_LENGTH = 8;
    private static final int MAX_LENGTH = 128;
    

    private static final Pattern HAS_UPPERCASE = Pattern.compile("[A-Z]");
    private static final Pattern HAS_LOWERCASE = Pattern.compile("[a-z]"); 
    private static final Pattern HAS_DIGIT = Pattern.compile("[0-9]");
    private static final Pattern HAS_SPECIAL_CHAR = Pattern.compile("[!@#$%^&*()_+=\\[\\]{};':\"\\\\|,.<>/?~`-]");
    

    private static final String[] COMMON_PASSWORDS = {
        "password", "123456", "123456789", "12345678", "12345",
        "qwerty", "abc123", "password123", "admin", "letmein",
        "welcome", "monkey", "dragon", "master", "hello"
    };
    

    private final String value;
    

    private final boolean isEncoded;
    

    public Password(String rawPassword) {
        this(rawPassword, false); 
    }
    

    private Password(String passwordValue, boolean isEncoded) {

        if (passwordValue == null || passwordValue.isEmpty()) {
            throw new WeakPasswordException("Password cannot be null or empty");
        }
        
        this.isEncoded = isEncoded;
        
        if (!isEncoded) {

            validateRawPassword(passwordValue);
        }
        

        this.value = passwordValue;
    }
    

    private void validateRawPassword(String rawPassword) {

        if (rawPassword.length() < MIN_LENGTH) {
            throw new WeakPasswordException("Password must be at least " + MIN_LENGTH + " characters long");
        }
        
        if (rawPassword.length() > MAX_LENGTH) {
            throw new WeakPasswordException("Password must not exceed " + MAX_LENGTH + " characters");
        }
        

        validateComplexity(rawPassword);
        

        validateNotCommon(rawPassword);
    }
    

    private void validateComplexity(String password) {
        StringBuilder missingRequirements = new StringBuilder("Password must contain: ");
        boolean hasError = false;
        
        if (!HAS_LOWERCASE.matcher(password).find()) {
            missingRequirements.append("lowercase letter, ");
            hasError = true;
        }
        
        if (!HAS_UPPERCASE.matcher(password).find()) {
            missingRequirements.append("uppercase letter, ");
            hasError = true;
        }
        
        if (!HAS_DIGIT.matcher(password).find()) {
            missingRequirements.append("number, ");
            hasError = true;
        }
        
        if (!HAS_SPECIAL_CHAR.matcher(password).find()) {
            missingRequirements.append("special character, ");
            hasError = true;
        }
        
        if (hasError) {

            String message = missingRequirements.toString().replaceAll(", $", "");
            throw new WeakPasswordException(message);
        }
    }
    

    private void validateNotCommon(String password) {
        String lowerPassword = password.toLowerCase();
        
        for (String commonPassword : COMMON_PASSWORDS) {
            if (lowerPassword.equals(commonPassword) || 
                lowerPassword.contains(commonPassword)) {
                throw new WeakPasswordException("Password is too common and not secure");
            }
        }
    }
    

    public String getValue() {
        return value;
    }
    

    public boolean isEncoded() {
        return isEncoded;
    }
    

    public int getStrengthScore() {
        if (isEncoded) {
            return 100; 
        }
        
        int score = 0;
        

        score += Math.min(value.length() * 2, 25);
        

        if (HAS_LOWERCASE.matcher(value).find()) score += 15;
        if (HAS_UPPERCASE.matcher(value).find()) score += 15;
        if (HAS_DIGIT.matcher(value).find()) score += 15;
        if (HAS_SPECIAL_CHAR.matcher(value).find()) score += 15;
        

        long uniqueChars = value.chars().distinct().count();
        score += Math.min(uniqueChars, 15);
        
        return Math.min(score, 100);
    }
    

    public PasswordStrength getStrengthLevel() {
        if (isEncoded) {
            return PasswordStrength.VERY_STRONG; 
        }
        
        int score = getStrengthScore();
        
        if (score >= 80) return PasswordStrength.VERY_STRONG;
        if (score >= 60) return PasswordStrength.STRONG;
        if (score >= 40) return PasswordStrength.MEDIUM;
        if (score >= 20) return PasswordStrength.WEAK;
        return PasswordStrength.VERY_WEAK;
    }
    

    public boolean meetsMinimumRequirements() {
        if (isEncoded) {
            return true; 
        }
        
        return value.length() >= MIN_LENGTH &&
               HAS_LOWERCASE.matcher(value).find() &&
               HAS_UPPERCASE.matcher(value).find() &&
               HAS_DIGIT.matcher(value).find() &&
               HAS_SPECIAL_CHAR.matcher(value).find();
    }
    

    @Override
    public String toString() {
        if (isEncoded) {
            return "Password{encoded=true, length=" + value.length() + "}";
        } else {
            return "Password{length=" + value.length() + ", strength=" + getStrengthLevel() + "}";
        }
    }
    

    public static Password of(String rawPassword) {
        return new Password(rawPassword);
    }
    

    public static Password fromEncoded(String encodedPassword) {
        return new Password(encodedPassword, true);
    }
    

    public static boolean isValid(String password) {
        try {
            new Password(password);
            return true;
        } catch (WeakPasswordException e) {
            return false;
        }
    }
    

    public static String getRequirementsDescription() {
        return String.format(
            "Password must be %d-%d characters with uppercase, lowercase, number, and special character",
            MIN_LENGTH, MAX_LENGTH
        );
    }
    

    public enum PasswordStrength {
        VERY_WEAK("Very Weak", "#ff4757"),
        WEAK("Weak", "#ff6b7a"), 
        MEDIUM("Medium", "#ffa726"),
        STRONG("Strong", "#66bb6a"),
        VERY_STRONG("Very Strong", "#4caf50");
        
        private final String displayName;
        private final String colorCode;
        
        PasswordStrength(String displayName, String colorCode) {
            this.displayName = displayName;
            this.colorCode = colorCode;
        }
        
        public String getDisplayName() { return displayName; }
        public String getColorCode() { return colorCode; }
    }
}