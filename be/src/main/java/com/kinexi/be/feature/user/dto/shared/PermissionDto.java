package com.kinexi.be.feature.user.dto.shared;

import lombok.*;

@Builder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class PermissionDto {
    private Long id;
    private String name;
    private String description;
}
