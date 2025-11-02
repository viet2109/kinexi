package com.kinexi.be.feature.auth.service;

import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import com.kinexi.be.core.util.TokenUtils;
import com.kinexi.be.feature.auth.dto.request.LoginRequest;
import com.kinexi.be.feature.auth.dto.request.RegisterRequest;
import com.kinexi.be.feature.auth.dto.request.ResetPasswordRequest;
import com.kinexi.be.feature.auth.dto.response.AuthResponse;
import com.kinexi.be.feature.auth.dto.response.TokenResponse;
import com.kinexi.be.feature.auth.entity.EmailVerificationToken;
import com.kinexi.be.feature.auth.entity.RefreshToken;
import com.kinexi.be.feature.auth.entity.ResetPasswordToken;
import com.kinexi.be.feature.auth.mapper.AuthMapper;
import com.kinexi.be.feature.auth.repository.EmailVerificationTokenRepository;
import com.kinexi.be.feature.auth.repository.RefreshTokenRepository;
import com.kinexi.be.feature.auth.repository.ResetPasswordTokenRepository;
import com.kinexi.be.feature.user.dto.response.internal.AuthenticatedUserDto;
import com.kinexi.be.feature.user.entity.User;
import com.kinexi.be.feature.user.enums.UserStatus;
import com.kinexi.be.feature.user.mapper.UserMapper;
import com.kinexi.be.feature.user.repository.UserRepository;
import com.kinexi.be.infra.external.email.impl.JavaMailEmailService;
import com.kinexi.be.security.jwt.CustomUserDetails;
import com.kinexi.be.security.jwt.JwtService;
import com.kinexi.be.security.service.AuthContextService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.Instant;
import java.time.Year;
import java.util.Map;
import java.util.concurrent.TimeUnit;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthMapper authMapper;
    private final JavaMailEmailService mailEmailService;
    private final EmailVerificationTokenRepository emailVerificationTokenRepository;
    private final ResetPasswordTokenRepository resetPasswordTokenRepository;
    private final AuthContextService authContextService;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    @Value("${app.email.verification-token-expiration}")
    private long emailVerificationTokenExpiration;

    @Value("${app.email.reset-password-token-expiration}")
    private long resetPasswordTokenExpiration;

    @Value("${app.jwt.refresh-token-expiration}")
    private long refreshTokenExpiration;

    @Value("${app.jwt.secret}")
    private String jwtSecret;

    private final UserMapper userMapper;
    private final RefreshTokenRepository refreshTokenRepository;

    @Transactional
    public AuthResponse login(LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );

            CustomUserDetails customUserDetails = (CustomUserDetails) authentication.getPrincipal();
            String email = customUserDetails.getUsername();
            User user = userRepository.findByEmail(email).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
            String accessToken = jwtService.generateAccessToken(email);
            String refreshToken = TokenUtils.generateToken();
            String refreshHashToken = TokenUtils.hashToken(jwtSecret, refreshToken);
            TokenResponse tokenResponse = TokenResponse.builder()
                    .accessToken(accessToken)
                    .refreshToken(refreshToken)
                    .build();
            RefreshToken refreshTokenEntity = RefreshToken.builder()
                    .user(user)
                    .token(refreshHashToken)
                    .expiresAt(Instant.now().plusMillis(refreshTokenExpiration))
                    .build();
            refreshTokenRepository.save(refreshTokenEntity);
            return AuthResponse.builder()
                    .user(userMapper.toAuth(user))
                    .token(tokenResponse)
                    .build();
        } catch (AuthenticationException ex) {
            throw new AppException(ErrorCode.INVALID_CREDENTIALS);
        }
    }

    @Transactional
    public void register(RegisterRequest request) {
        String email = request.getEmail();
        userRepository.findByEmail(email).ifPresentOrElse(user -> {
            if (user.getStatus() != UserStatus.PENDING) throw new AppException(ErrorCode.USER_ALREADY_EXISTS);
            user.setPassword(passwordEncoder.encode(request.getPassword()));
            user.setFirstName(request.getFirstName());
            user.setLastName(request.getLastName());
            User savedUser = userRepository.save(user);
            sendVerificationEmail(email, savedUser.getFullName());
        }, () -> {
            request.setPassword(passwordEncoder.encode(request.getPassword()));
            User newUser = authMapper.requestToEntity(request);
            User savedUser = userRepository.save(newUser);
            sendVerificationEmail(email, savedUser.getFullName());
        });
    }

    private void sendVerificationEmail(String toEmail, String fullName) {
        String subject = "Verify your email address for Kinexi";
        String rawToken = TokenUtils.generateToken();
        String hashToken = TokenUtils.hashToken(jwtSecret, rawToken);
        EmailVerificationToken token = EmailVerificationToken.builder()
                .user(userRepository.findByEmail(toEmail).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND)))
                .token(hashToken)
                .expiresAt(Instant.now().plusMillis(emailVerificationTokenExpiration))
                .build();

        String verificationUrl = String.format("%s/auth/verify-email?token=%s", frontendUrl, rawToken);

        mailEmailService.sendTemplate(toEmail, subject, "/auth/verify-email",
                Map.of(
                        "fullName", fullName,
                        "verificationUrl", verificationUrl,
                        "otpExpireMinutes", TimeUnit.MILLISECONDS.toHours(emailVerificationTokenExpiration),
                        "year", Year.now().getValue()
                ));

        emailVerificationTokenRepository.save(token);
    }

    @Transactional
    public TokenResponse refreshToken(String rft) {
        String hashRft = TokenUtils.hashToken(jwtSecret, rft);
        RefreshToken refreshTokenEntity = refreshTokenRepository.findByToken(hashRft).orElseThrow(() -> new AppException(ErrorCode.TOKEN_INVALID));
        if (refreshTokenEntity.isExpired()) {
            throw new AppException(ErrorCode.TOKEN_EXPIRED);
        }
        String email = refreshTokenEntity.getUser().getEmail();
        String accessToken = jwtService.generateAccessToken(email);
        String refreshToken = TokenUtils.generateToken();
        String refreshHashToken = TokenUtils.hashToken(jwtSecret, refreshToken);
        refreshTokenEntity.setToken(refreshHashToken);
        refreshTokenEntity.setExpiresAt(Instant.now().plusMillis(refreshTokenExpiration));
        refreshTokenRepository.save(refreshTokenEntity);
        return TokenResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .build();
    }

    @Transactional
    public void verifyEmail(String token) {
        String hashToken = TokenUtils.hashToken(jwtSecret, token);
        EmailVerificationToken verificationToken = emailVerificationTokenRepository.findByToken(hashToken).orElseThrow(() -> new AppException(ErrorCode.TOKEN_INVALID));
        if (verificationToken.isExpired()) {
            throw new AppException(ErrorCode.TOKEN_EXPIRED);
        }
        User user = verificationToken.getUser();
        if (user.getStatus() != UserStatus.PENDING) {
            throw new AppException(ErrorCode.BAD_REQUEST);
        }
        user.setStatus(UserStatus.ACTIVE);
        user.setEmailVerified(true);
        user = userRepository.save(user);
        emailVerificationTokenRepository.deleteAllByUser(user);
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        String token = request.getToken();
        String password = request.getPassword();
        String hashToken = TokenUtils.hashToken(jwtSecret, token);
        ResetPasswordToken resetPasswordToken = resetPasswordTokenRepository.findByToken(hashToken).stream().findFirst().orElseThrow(() -> new AppException(ErrorCode.TOKEN_INVALID));
        if (resetPasswordToken.isExpired()) {
            throw new AppException(ErrorCode.TOKEN_EXPIRED);
        }
        User user = resetPasswordToken.getUser();
        String userPassword = user.getPassword();
        if (passwordEncoder.matches(password, userPassword)) {
            throw new AppException(ErrorCode.BAD_REQUEST);
        }
        user.setPassword(passwordEncoder.encode(password));
        userRepository.save(user);
        resetPasswordTokenRepository.deleteAllByUser(user);
    }

    @Transactional
    public void forgotPassword(String email) {
        User user = userRepository.findByEmail(email).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        String subject = "Reset your password for Kinexi";
        String token = TokenUtils.generateToken();
        String hashToken = TokenUtils.hashToken(jwtSecret, token);
        ResetPasswordToken resetPasswordToken = ResetPasswordToken.builder()
                .user(user)
                .token(hashToken)
                .expiresAt(Instant.now().plusMillis(resetPasswordTokenExpiration))
                .build();

        String resetUrl = String.format("%s/auth/reset-password?token=%s", frontendUrl, token);

        mailEmailService.sendTemplate(email, subject, "/auth/reset-password",
                Map.of(
                        "fullName", user.getFullName(),
                        "resetUrl", resetUrl,
                        "resetExpireMinutes", TimeUnit.MILLISECONDS.toHours(resetPasswordTokenExpiration),
                        "year", Year.now().getValue()
                ));
        resetPasswordTokenRepository.save(resetPasswordToken);
    }

    @Transactional(readOnly = true)
    public AuthenticatedUserDto getCurrentUser() {
        String email = authContextService.getCurrentUsername();
        if (!StringUtils.hasText(email)) throw new AppException(ErrorCode.UNAUTHORIZED);
        User user = userRepository.findByEmail(email).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        return userMapper.toAuth(user);
    }

    @Transactional
    public void logout(String refreshToken) {
        String refreshHashToken = TokenUtils.hashToken(jwtSecret, refreshToken);
        refreshTokenRepository.deleteByToken(refreshHashToken);
    }
}
