package com.agileforge.infrastructure.adapters.persistence.mappers;

import org.springframework.stereotype.Component;
import java.lang.reflect.Field;


@Component
public class PersistenceMapperUtils {
    

    public void setPrivateField(Object target, String fieldName, Object value) {
        try {
            Field field = target.getClass().getDeclaredField(fieldName);
            field.setAccessible(true);
            field.set(target, value);
        } catch (Exception e) {
            throw new RuntimeException("Failed to set field " + fieldName + " on " + target.getClass().getSimpleName(), e);
        }
    }
    

    public Object getPrivateField(Object source, String fieldName) {
        try {
            Field field = source.getClass().getDeclaredField(fieldName);
            field.setAccessible(true);
            return field.get(source);
        } catch (Exception e) {
            throw new RuntimeException("Failed to get field " + fieldName + " from " + source.getClass().getSimpleName(), e);
        }
    }
}