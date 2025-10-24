package com.kinexi.be.feature.user.dto.response.external;

import lombok.*;

import java.util.UUID;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class UserPreviewDto {
    private UUID id;
    private String fullName;
    private String avatarUrl;
    private String status;
}
