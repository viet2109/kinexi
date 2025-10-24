package com.kinexi.be.core.exception;

import com.kinexi.be.core.response.ApiErrorResponse;
import com.kinexi.be.core.response.FieldValidationError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AppException.class)
    public ResponseEntity<ApiErrorResponse> handleAppException(AppException ex, HttpServletRequest request) {
        ApiErrorResponse errorResponse = ApiErrorResponse
                .builder()
                .status(ex.getErrorCode().getStatus())
                .message(ex.getErrorCode().getMessage())
                .path(request.getRequestURI())
                .build();

        return new ResponseEntity<>(errorResponse, errorResponse.getStatus());
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiErrorResponse> handleMethodArgumentNotValidException(MethodArgumentNotValidException ex, HttpServletRequest request) {
        List<FieldValidationError> errors = ex.getBindingResult().getFieldErrors().stream().map(fieldError -> FieldValidationError
                .builder()
                .field(fieldError.getField())
                .message(fieldError.getDefaultMessage())
                .build()).toList();

        ApiErrorResponse errorResponse = ApiErrorResponse
                .builder()
                .errors(errors)
                .status(HttpStatus.BAD_REQUEST)
                .message("Validation failed")
                .path(request.getRequestURI())
                .build();

        return new ResponseEntity<>(errorResponse, errorResponse.getStatus());
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ApiErrorResponse> handleConstraintViolationException(ConstraintViolationException ex, HttpServletRequest request) {
        List<FieldValidationError> errors = ex.getConstraintViolations().stream().map(violation -> FieldValidationError
                .builder()
                .field(violation.getPropertyPath().toString())
                .message(violation.getMessage())
                .build()).toList();

        ApiErrorResponse errorResponse = ApiErrorResponse
                .builder()
                .status(HttpStatus.BAD_REQUEST)
                .message("Invalid parameters")
                .path(request.getRequestURI())
                .errors(errors)
                .build();

        return new ResponseEntity<>(errorResponse, errorResponse.getStatus());
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiErrorResponse> handleOtherExceptions(HttpServletRequest request) {
        ApiErrorResponse errorResponse = ApiErrorResponse
                .builder()
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .message("An unexpected error occurred")
                .path(request.getRequestURI())
                .build();

        return new ResponseEntity<>(errorResponse, errorResponse.getStatus());
    }
}
