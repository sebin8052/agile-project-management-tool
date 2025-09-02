package com.agileforge.domain.exceptions;

public class InvalidEmailException extends DomainException {
    
    public InvalidEmailException(String message) {
        super(message);
    }
    
    public InvalidEmailException(String message, Throwable cause) {
        super(message, cause);
    }
    
    @Override
    public String getErrorCategory() {
        return "EMAIL_VALIDATION_ERROR";
    }
    
    @Override
    public ErrorSeverity getSeverity() {
        return ErrorSeverity.MEDIUM;
    }
}