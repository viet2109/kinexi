package com.kinexi.be.security.jwt;

import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import jakarta.annotation.PostConstruct;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Slf4j
@Service
public class JwtService {
    @Value("${app.jwt.secret}")
    private String secretKey;

    @Value("${app.jwt.access-token-expiration}")
    private long accessTokenExpiration;

    @Value("${app.jwt.refresh-token-expiration}")
    private long refreshTokenExpiration;

    @Value("${app.email.verification-token-expiration}")
    private long emailVerificationTokenExpiration;

    @Value("${app.jwt.issuer}")
    private String issuer;

    @Value("${app.jwt.audience}")
    private String audience;

    private Algorithm algorithm;

    private JWTVerifier verifier;

    @PostConstruct
    public void init() {
        algorithm = Algorithm.HMAC256(secretKey);
        verifier = JWT.require(algorithm)
                .withIssuer(issuer)
                .withAudience(audience)
                .build();
    }

    public String generateAccessToken(String email) {
        Instant now = Instant.now();
        return JWT
                .create()
                .withSubject(email)
                .withIssuer(issuer)
                .withIssuedAt(now)
                .withAudience(audience)
                .withExpiresAt(now.plusMillis(accessTokenExpiration))
                .withClaim("type", TokenType.ACCESS.getType())
                .sign(algorithm);
    }


    public String generateRefreshToken(String email) {
        Instant now = Instant.now();
        return JWT
                .create()
                .withSubject(email)
                .withIssuer(issuer)
                .withIssuedAt(now)
                .withAudience(audience)
                .withExpiresAt(now.plusMillis(refreshTokenExpiration))
                .withClaim("type", TokenType.REFRESH.getType())
                .sign(algorithm);
    }

    public DecodedJWT validateToken(String token) {
        return verifier.verify(token);
    }

    public String extractSubject(String token) {
        DecodedJWT decodedJWT = validateToken(token);
        return decodedJWT.getSubject();
    }

    public String extractTokenType(String token) {
        DecodedJWT decodedJWT = validateToken(token);
        return decodedJWT.getClaim("type").asString();
    }

    public boolean isValidToken(String token) {
        try {
            String tokenType = extractTokenType(token);
            return TokenType.ACCESS.getType().equals(tokenType);
        } catch (JWTVerificationException e) {
            return false;
        }
    }

    public boolean isValidRefreshToken(String token) {
        try {
            String tokenType = extractTokenType(token);
            return TokenType.REFRESH.getType().equals(tokenType);
        } catch (JWTVerificationException e) {
            return false;
        }
    }

    public Instant extractExpiredAt(String token) {
        DecodedJWT decodedJWT = validateToken(token);
        return decodedJWT.getExpiresAt().toInstant();
    }

    @AllArgsConstructor
    @Getter
    enum TokenType {
        ACCESS("access"),
        REFRESH("refresh");
        private final String type;
    }
}
