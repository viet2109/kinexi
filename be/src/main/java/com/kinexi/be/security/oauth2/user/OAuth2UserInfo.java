package com.kinexi.be.security.oauth2.user;

import lombok.Getter;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.util.Map;

@SuperBuilder
@Getter
@Setter
public abstract class OAuth2UserInfo {
    protected Map<String, Object> attributes;
    protected String email;
    protected boolean emailVerified;

    public abstract String getId();

    public abstract String getName();

    public abstract String getAvatarUrl();

    public abstract String getFirstName();

    public abstract String getLastName();
}
