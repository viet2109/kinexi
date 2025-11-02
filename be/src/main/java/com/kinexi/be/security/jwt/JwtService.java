package com.kinexi.be.security.jwt;

import com.auth0.jwt.JWT;
import com.auth0.jwt.JWTVerifier;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.exceptions.TokenExpiredException;
import com.auth0.jwt.interfaces.DecodedJWT;
import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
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
        } catch (TokenExpiredException e) {
            throw new AppException(ErrorCode.TOKEN_EXPIRED);
        } catch (JWTVerificationException e) {
            throw new AppException(ErrorCode.TOKEN_INVALID);
        }
    }

    @AllArgsConstructor
    @Getter
    enum TokenType {
        ACCESS("access"),
        REFRESH("refresh");
        private final String type;
    }
}
