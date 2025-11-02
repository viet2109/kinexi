package com.kinexi.be.core.annotation;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * - canonical name: <resource>:<action>:<scope>
 * scope = <ownership>[_<visibility>]
 */
@Retention(RetentionPolicy.RUNTIME)
@Target({ElementType.TYPE, ElementType.METHOD})
public @interface ResourcePermissions {
    String resource();

    Permission[] value() default {};

    @Retention(RetentionPolicy.RUNTIME)
    @Target({ElementType.TYPE, ElementType.METHOD})
    @interface Permission {
        Action action();

        Ownership ownership();

        Visibility[] visibility() default {};

        String description() default "";

        Role[] roles();
    }

    enum Action {
        CREATE,
        READ,
        UPDATE,
        DELETE,
    }

    enum Ownership {
        OWN,
        ANY
    }

    enum Visibility {
        PUBLIC,
        RESTRICTED,
    }

    @AllArgsConstructor
    @Getter
    enum Role {
        USER("Regular user"),
        MODERATOR("Moderator with elevated privileges"),
        ADMIN("Administrator with full access"),
        ALL("All roles");
        private final String description;
    }
}
