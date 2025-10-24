package com.kinexi.be.security.oauth2.service;

import com.kinexi.be.feature.user.entity.Profile;
import com.kinexi.be.feature.user.entity.User;
import com.kinexi.be.feature.user.enums.AuthProvider;
import com.kinexi.be.feature.user.enums.UserStatus;
import com.kinexi.be.feature.user.repository.UserRepository;
import com.kinexi.be.security.oauth2.dto.CustomOidcUser;
import com.kinexi.be.security.oauth2.user.OAuth2UserInfo;
import com.kinexi.be.security.oauth2.user.OAuth2UserInfoFactory;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class CustomOidcUserService extends OidcUserService {
    private final UserRepository userRepository;

    @Override
    @Transactional
    public OidcUser loadUser(OidcUserRequest userRequest) throws OAuth2AuthenticationException {
        OidcUser oidcUser = super.loadUser(userRequest);
        String registrationId = userRequest.getClientRegistration().getRegistrationId();
        log.info("load OIDC user: {} from {}", oidcUser.getClaims(), registrationId);
        Map<String, Object> attributes = oidcUser.getClaims();

        OAuth2UserInfo oAuth2UserInfo = OAuth2UserInfoFactory.getOAuth2UserInfo(
                registrationId, attributes);

        log.info("emailVerified: {}", oAuth2UserInfo.isEmailVerified());

        Optional<User> uOpt = userRepository.findByEmail(oAuth2UserInfo.getEmail());
        User user = uOpt.orElseGet(() -> createUser(oAuth2UserInfo, userRequest.getClientRegistration().getRegistrationId()));

        List<? extends GrantedAuthority> authorities = user.getRoles().stream()
                .map(role -> new SimpleGrantedAuthority(role.getName())).toList();

        return CustomOidcUser
                .builder()
                .id(user.getId())
                .idToken(oidcUser.getIdToken())
                .userInfo(oidcUser.getUserInfo())
                .attributes(attributes)
                .authorities(authorities)
                .email(user.getEmail())
                .build();
    }

    private User createUser(OAuth2UserInfo userInfo, String registrationId) {
        User user = User.builder()
                .authProvider(AuthProvider.valueOf(registrationId.toUpperCase()))
                .providerId(userInfo.getId())
                .email(userInfo.getEmail())
                .firstName(userInfo.getFirstName())
                .lastName(userInfo.getLastName())
                .emailVerified(userInfo.isEmailVerified())
                .status(UserStatus.ACTIVE)
                .profile(Profile
                        .builder()
                        .avatarUrl(userInfo.getAvatarUrl())
                        .build()
                )
                .build();
        return userRepository.save(user);
    }
}
