package com.kinexi.be.feature.user.dto.response.admin;

import com.kinexi.be.feature.user.dto.shared.ProfileDto;
import com.kinexi.be.feature.user.dto.shared.RoleDto;
import lombok.*;

import java.time.Instant;
import java.util.Set;
import java.util.UUID;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class AdminUserDto {
    private UUID id;
    private String email;
    private String fullName;
    private ProfileDto profile;
    private boolean emailVerified;
    private String status;
    private Set<RoleDto> roles;
    private String authProvider;
    private String providerId;
    private Instant bannedUntil;
    private Instant createdAt;
    private Instant updatedAt;
}
