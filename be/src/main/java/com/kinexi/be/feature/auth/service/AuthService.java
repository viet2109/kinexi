package com.kinexi.be.feature.auth.service;

import com.kinexi.be.feature.auth.dto.request.LoginRequest;
import com.kinexi.be.feature.auth.dto.request.RegisterRequest;
import com.kinexi.be.feature.auth.dto.response.AuthResponse;
import com.kinexi.be.feature.user.dto.request.DeviceTokenRequest;
import com.kinexi.be.feature.user.entity.DeviceToken;
import com.kinexi.be.feature.user.entity.User;
import com.kinexi.be.feature.user.mapper.DeviceTokenMapper;
import com.kinexi.be.feature.user.repository.UserRepository;
import com.kinexi.be.security.jwt.CustomUserDetails;
import com.kinexi.be.security.jwt.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final DeviceTokenMapper deviceTokenMapper;

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        String accessToken = jwtService.generateAccessToken(userDetails.getUsername());
        String refreshToken = jwtService.generateRefreshToken(userDetails.getUsername());

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .build();
    }

    @Transactional
    public void register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already in use");
        }
        DeviceToken token = deviceTokenMapper.dtoToEntity(DeviceTokenRequest
                .builder()
                .platform(DeviceToken.Platform.ANDROID)
                .token("kskskskskskks")
                .userId(1L)
                .build());
        User newUser = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();
        userRepository.save(newUser);
    }
}
