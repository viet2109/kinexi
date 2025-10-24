package com.kinexi.be.core.response;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.*;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.util.List;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_EMPTY)
@Getter
@Setter
public class ApiErrorResponse {
    private HttpStatus status;
    private String message;
    private String path;
    private List<FieldValidationError> errors;
    @Builder.Default
    private Instant timestamp = Instant.now();
}
