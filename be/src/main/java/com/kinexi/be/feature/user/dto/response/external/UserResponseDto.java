package com.kinexi.be.feature.user.dto.response.external;

import com.kinexi.be.feature.user.dto.shared.ProfileDto;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class UserResponseDto {
    private UUID id;
    private String firstName;
    private String lastName;
    private String status;
    private ProfileDto profile;
    private Instant createdAt;
}
