package com.kinexi.be.feature.user.dto.request;

import com.kinexi.be.feature.user.entity.DeviceToken;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Builder
@Data
public class DeviceTokenRequest {
    @NotBlank(message = "Token must not be blank")
    private String token;
    @NotNull(message = "User ID must not be null")
    private Long userId;
    private String ipAddress;
    private String userAgent;
    private String appVersion;
    private String deviceId;
    private DeviceToken.Platform platform;
}
