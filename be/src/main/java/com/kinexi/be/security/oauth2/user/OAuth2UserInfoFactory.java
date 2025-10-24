package com.kinexi.be.security.oauth2.user;

import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import com.kinexi.be.feature.user.enums.AuthProvider;

import java.util.Map;

public class OAuth2UserInfoFactory {
    public static OAuth2UserInfo getOAuth2UserInfo(String registrationId, Map<String, Object> attributes) {
        if (registrationId.equalsIgnoreCase(AuthProvider.GOOGLE.toString())) {
            return GoogleOAuth2UserInfo.builder().attributes(attributes).build();
        } else if (registrationId.equalsIgnoreCase(AuthProvider.GITHUB.toString())) {
            return GithubOAuth2UserInfo.builder().attributes(attributes).build();
        }
        throw new AppException(ErrorCode.UNSUPPORTED_AUTH_PROVIDER);
    }
}