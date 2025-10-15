package com.kinexi.be.security.service;

import com.kinexi.be.core.util.CookieUtils;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.Optional;

@Service
public class CookieService {

    @Value("${app.jwt.refresh-token-expiration}")
    private long refreshTokenExpiration;

    public void addRefreshTokenCookie(HttpServletResponse response, String token) {
        ResponseCookie cookie = CookieUtils.createRefreshTokenCookie(token, refreshTokenExpiration);
        response.setHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }

    public void clearRefreshTokenCookie(HttpServletResponse response) {
        ResponseCookie cookie = CookieUtils.deleteRefreshTokenCookie();
        response.setHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }

    public Optional<String> getRefreshTokenFromRequest(HttpServletRequest request) {
        return Arrays.stream(Optional.ofNullable(request.getCookies()).orElse(new Cookie[0]))
                .filter(c -> "refresh_token".equals(c.getName()))
                .map(Cookie::getValue)
                .findFirst();
    }
}