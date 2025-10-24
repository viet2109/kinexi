package com.kinexi.be.feature.user.dto.response.internal;

import com.kinexi.be.feature.user.dto.shared.ProfileDto;
import com.kinexi.be.feature.user.dto.shared.RoleDto;
import com.kinexi.be.feature.user.enums.UserStatus;
import lombok.*;

import java.time.Instant;
import java.util.Set;
import java.util.UUID;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AuthenticatedUserDto {
    private UUID id;
    private String email;
    private String firstName;
    private String lastName;
    private ProfileDto profile;
    private boolean emailVerified;
    private String status;
    private String authProvider;
    private Set<RoleDto> roles;
    private Instant createdAt;
    private Instant updatedAt;
}