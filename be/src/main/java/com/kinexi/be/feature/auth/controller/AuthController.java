package com.kinexi.be.feature.auth.controller;

import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import com.kinexi.be.core.util.CookieUtils;
import com.kinexi.be.feature.auth.dto.request.LoginRequest;
import com.kinexi.be.feature.auth.dto.request.RegisterRequest;
import com.kinexi.be.feature.auth.dto.request.ResetPasswordRequest;
import com.kinexi.be.feature.auth.dto.response.AuthResponse;
import com.kinexi.be.feature.auth.dto.response.TokenResponse;
import com.kinexi.be.feature.auth.service.AuthService;
import com.kinexi.be.feature.user.dto.response.internal.AuthenticatedUserDto;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
@Tag(name = "Auth", description = "User authentication and authorization APIs")
public class AuthController {
    private final AuthService authService;
    @Value("${app.jwt.refresh-token-expiration}")
    private long refreshTokenExpiration;

    @PostMapping("/login")
    @Operation(
            summary = "Login",
            description = "Authenticate a user using credentials. Returns an access token and sets the refresh token as an HttpOnly cookie.")
    public ResponseEntity<AuthResponse> login(
            @RequestBody @Valid LoginRequest request,
            HttpServletResponse response) {
        AuthResponse authResponse = authService.login(request);
        CookieUtils.addCookie(response, "refresh_token", authResponse.getToken().getRefreshToken(), refreshTokenExpiration, "/api/auth");
        authResponse.getToken().setRefreshToken(null);
        return ResponseEntity.ok(authResponse);
    }

    @PostMapping("/register")
    @Operation(
            summary = "User registration",
            description = "Create a new user account and send a verification email")
    public ResponseEntity<Void> register(@RequestBody @Valid RegisterRequest request) {
        authService.register(request);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/me")
    public ResponseEntity<AuthenticatedUserDto> getCurrentUser() {
        AuthenticatedUserDto userDto = authService.getCurrentUser();
        return ResponseEntity.ok(userDto);
    }

    @PostMapping("/token/refresh")
    @Operation(
            summary = "Refresh access token",
            description = "Read the refresh token from an HttpOnly cookie named 'refresh_token' and return a new access token.")
    public ResponseEntity<String> refreshToken(
            HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = CookieUtils.getCookie(request, "refresh_token").orElseThrow(() -> new AppException(ErrorCode.COOKIE_NOT_FOUND)).getValue();
        TokenResponse tokenResponse = authService.refreshToken(refreshToken);
        CookieUtils.addCookie(response, "refresh_token", tokenResponse.getRefreshToken(), refreshTokenExpiration, "/api/auth");
        return ResponseEntity.ok(tokenResponse.getAccessToken());
    }

    @PostMapping("/email/verify")
    @Operation(
            summary = "Verify email",
            description = "Verify a user's email address using the token sent by email.")
    public ResponseEntity<Void> verifyEmail(@RequestBody String token) {
        authService.verifyEmail(token);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/password/forgot")
    public ResponseEntity<Void> forgotPassword(@RequestBody String email) {
        authService.forgotPassword(email);
        return ResponseEntity.ok().build();
    }

    @PatchMapping("/password/reset")
    public ResponseEntity<Void> resetPassword(@RequestBody @Valid ResetPasswordRequest request) {
        authService.resetPassword(request);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = CookieUtils.getCookie(request, "refresh_token").orElseThrow(() -> new AppException(ErrorCode.COOKIE_NOT_FOUND)).getValue();
        authService.logout(refreshToken);
        CookieUtils.deleteCookie(response, "refresh_token");
        return ResponseEntity.noContent().build();
    }
}
