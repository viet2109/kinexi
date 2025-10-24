package com.kinexi.be.feature.auth.dto.response;

import com.kinexi.be.feature.user.dto.response.internal.AuthenticatedUserDto;
import lombok.Builder;
import lombok.Data;

@Builder
@Data
public class AuthResponse {
    private TokenResponse token;
    private AuthenticatedUserDto user;
}
