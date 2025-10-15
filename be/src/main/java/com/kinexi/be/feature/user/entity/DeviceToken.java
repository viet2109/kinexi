package com.kinexi.be.feature.user.entity;

import com.kinexi.be.core.base.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Entity
@Table(name = "device_tokens")
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class DeviceToken extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String token;

    @ManyToOne(fetch = FetchType.LAZY)
    private User user;

    @Enumerated(EnumType.STRING)
    private Platform platform;

    private String ipAddress;

    private String userAgent;

    private String appVersion;

    private String deviceId;

    @Builder.Default
    @Column(nullable = false)
    private Boolean active = true;

    public enum Platform {
        ANDROID,
        IOS,
        WEB
    }
}
