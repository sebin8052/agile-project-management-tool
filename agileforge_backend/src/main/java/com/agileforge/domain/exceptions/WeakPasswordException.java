package com.agileforge.domain.exceptions;

public class WeakPasswordException extends DomainException {
    
    public WeakPasswordException(String message) {
        super(message);
    }
    
    public WeakPasswordException(String message, Throwable cause) {
        super(message, cause);
    }
    
    @Override
    public String getErrorCategory() {
        return "PASSWORD_VALIDATION_ERROR";
    }
    
    @Override
    public ErrorSeverity getSeverity() {
        return ErrorSeverity.MEDIUM;
    }
}