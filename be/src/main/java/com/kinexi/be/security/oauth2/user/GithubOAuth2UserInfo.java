package com.kinexi.be.security.oauth2.user;

import lombok.experimental.SuperBuilder;

import java.util.Arrays;

@SuperBuilder
public class GithubOAuth2UserInfo extends OAuth2UserInfo {
    @Override
    public String getId() {
        return ((Integer) attributes.get("id")).toString();
    }

    @Override
    public String getName() {
        return (String) attributes.get("name");
    }

    @Override
    public String getAvatarUrl() {
        return (String) attributes.get("avatar_url");
    }

    @Override
    public String getFirstName() {
        String name = getName();
        if (name == null) return null;
        String[] parts = name.trim().split("\\s+");
        return parts.length == 0 ? null : parts[parts.length - 1];
    }

    @Override
    public String getLastName() {
        String name = getName();
        if (name == null) return null;
        String[] parts = name.trim().split("\\s+");
        if (parts.length <= 1) return null;
        return String.join(" ", Arrays.copyOfRange(parts, 0, parts.length - 1));
    }
}
