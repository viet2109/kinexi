package com.kinexi.be.feature.user.entity;

import com.kinexi.be.core.annotation.ResourcePermissions;
import com.kinexi.be.core.base.BaseTimeEntity;
import com.kinexi.be.feature.user.enums.AuthProvider;
import com.kinexi.be.feature.user.enums.UserStatus;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@ResourcePermissions(resource = "user", value = {
        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.CREATE,
                ownership = ResourcePermissions.Ownership.ANY,
                description = "Any user can register/create their own account",
                roles = {ResourcePermissions.Role.ALL}
        ),

        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.READ,
                ownership = ResourcePermissions.Ownership.OWN,
                description = "User can read their own private information",
                roles = {ResourcePermissions.Role.ALL}
        ),
        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.READ,
                ownership = ResourcePermissions.Ownership.ANY,
                visibility = {ResourcePermissions.Visibility.PUBLIC},
                description = "Anyone can read public user profiles",
                roles = {ResourcePermissions.Role.ALL}
        ),
        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.READ,
                ownership = ResourcePermissions.Ownership.ANY,
                visibility = {ResourcePermissions.Visibility.RESTRICTED},
                description = "User can read restricted information of other users",
                roles = {ResourcePermissions.Role.MODERATOR, ResourcePermissions.Role.ADMIN}
        ),

        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.UPDATE,
                ownership = ResourcePermissions.Ownership.OWN,
                description = "User can update their own profile information",
                roles = {ResourcePermissions.Role.ALL}
        ),
        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.UPDATE,
                ownership = ResourcePermissions.Ownership.ANY,
                description = "Admin can update any user's information",
                roles = {ResourcePermissions.Role.ADMIN}
        ),

        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.DELETE,
                ownership = ResourcePermissions.Ownership.OWN,
                description = "User can delete/deactivate their own account",
                roles = {ResourcePermissions.Role.ALL}
        ),
        @ResourcePermissions.Permission(
                action = ResourcePermissions.Action.DELETE,
                ownership = ResourcePermissions.Ownership.ANY,
                description = "Admin can delete any user account",
                roles = {ResourcePermissions.Role.ADMIN}
        )
})
@Entity
@Table(name = "users")
@Getter
@Setter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class User extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true, length = 254)
    private String email;

    private String password;

    @Column(length = 100)
    private String firstName;

    @Column(length = 100)
    private String lastName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private UserStatus status = UserStatus.PENDING;

    @Column(nullable = false)
    @Builder.Default
    private boolean emailVerified = false;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private AuthProvider authProvider = AuthProvider.LOCAL;

    private String providerId;

    private Instant bannedUntil;

    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    private Profile profile;

    @ManyToMany
    @Builder.Default
    private Set<Role> roles = new HashSet<>();

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private Set<DeviceToken> tokens = new HashSet<>();

    public String getFullName() {
        if (firstName == null && lastName == null) {
            return "User";
        }
        return firstName + " " + lastName;
    }
}
