package com.kinexi.be.security.oauth2.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import com.kinexi.be.feature.user.entity.Profile;
import com.kinexi.be.feature.user.entity.User;
import com.kinexi.be.feature.user.enums.AuthProvider;
import com.kinexi.be.feature.user.enums.UserStatus;
import com.kinexi.be.feature.user.repository.UserRepository;
import com.kinexi.be.security.oauth2.dto.CustomOAuth2User;
import com.kinexi.be.security.oauth2.user.OAuth2UserInfo;
import com.kinexi.be.security.oauth2.user.OAuth2UserInfoFactory;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestTemplate;

import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService extends DefaultOAuth2UserService {
    private final UserRepository userRepository;
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    @Transactional
    public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {
        OAuth2User oAuth2User = super.loadUser(userRequest);
        log.info("load user: {}", oAuth2User.getAttributes());
        return processOAuth2User(userRequest, oAuth2User);
    }

    private OAuth2User processOAuth2User(OAuth2UserRequest userRequest, OAuth2User oAuth2User) {
        String registrationId = userRequest.getClientRegistration().getRegistrationId();
        OAuth2UserInfo oAuth2UserInfo = OAuth2UserInfoFactory.getOAuth2UserInfo(
                registrationId,
                oAuth2User.getAttributes()
        );
        String email = oAuth2UserInfo.getEmail();
        boolean emailVerified = oAuth2UserInfo.isEmailVerified();
        if (!StringUtils.hasText(email) && registrationId.equalsIgnoreCase(AuthProvider.GITHUB.name())) {
            String accessToken = userRequest.getAccessToken().getTokenValue();
            EmailResult emailResult = fetchPrimaryEmailFromGithub(accessToken);
            email = emailResult.email;
            emailVerified = emailResult.verified;
            log.info("Fetched email from GitHub API: {}", email);
        }

        if (!StringUtils.hasText(email)) {
            log.info("Email is empty");
            throw new AppException(ErrorCode.GITHUB_EMAILS_NOT_FOUND);
        }

        oAuth2UserInfo.setEmail(email);
        oAuth2UserInfo.setEmailVerified(emailVerified);
        Optional<User> userOptional = userRepository.findByEmail(oAuth2UserInfo.getEmail());
        User user = userOptional.orElseGet(() -> createUser(oAuth2UserInfo, registrationId));

        return CustomOAuth2User.builder()
                .id(user.getId())
                .email(user.getEmail())
                .authorities(user.getRoles().stream().map(role -> new SimpleGrantedAuthority(role.getName())).toList())
                .attributes(oAuth2User.getAttributes())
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
                .profile(
                        Profile
                                .builder()
                                .avatarUrl(userInfo.getAvatarUrl())
                                .build()
                )
                .build();
        return userRepository.save(user);
    }

    private EmailResult fetchPrimaryEmailFromGithub(String accessToken) {
        String url = "https://api.github.com/user/emails";
        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken);
        headers.setAccept(Collections.singletonList(MediaType.APPLICATION_JSON));
        HttpEntity<Void> entity = new HttpEntity<>(headers);

        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
        if (response.getStatusCode() != HttpStatus.OK) {
            throw new AppException(ErrorCode.GITHUB_EMAILS_FETCH_FAILED);
        }

        String body = response.getBody();
        if (!StringUtils.hasText(body)) {
            throw new AppException(ErrorCode.GITHUB_EMAILS_NOT_FOUND);
        }

        try {
            List<Map<String, Object>> emails = mapper.readValue(body, new TypeReference<>() {
            });
            String firstNonEmpty = null;
            String anyVerified = null;

            for (Map<String, Object> e : emails) {
                Object emailObj = e.get("email");
                String mail = emailObj == null ? null : String.valueOf(emailObj).trim();
                if (!StringUtils.hasText(mail)) continue;

                Object primaryObj = e.get("primary");
                boolean primary = (primaryObj instanceof Boolean) ? (Boolean) primaryObj
                        : Boolean.parseBoolean(String.valueOf(primaryObj));

                Object verifiedObj = e.get("verified");
                boolean verified = (verifiedObj instanceof Boolean) ? (Boolean) verifiedObj
                        : Boolean.parseBoolean(String.valueOf(verifiedObj));

                if (firstNonEmpty == null) firstNonEmpty = mail;

                if (primary && verified) {
                    return new EmailResult(mail, true);
                }

                if (verified && anyVerified == null) {
                    anyVerified = mail;
                }
            }

            if (firstNonEmpty == null) {
                throw new AppException(ErrorCode.GITHUB_EMAILS_NOT_FOUND);
            }
            return anyVerified != null ? new EmailResult(anyVerified, true) : new EmailResult(firstNonEmpty, false);
        } catch (JsonProcessingException ex) {
            throw new AppException(ErrorCode.GITHUB_EMAILS_PARSE_ERROR);
        } catch (AppException ae) {
            throw ae;
        } catch (Exception ex) {
            throw new AppException(ErrorCode.GITHUB_EMAILS_FETCH_FAILED);
        }
    }

    private record EmailResult(String email, boolean verified) {
    }
}
