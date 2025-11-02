package com.kinexi.be.core.filter;

import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.feature.user.repository.UserRepository;
import com.kinexi.be.security.jwt.CustomUserDetails;
import com.kinexi.be.security.jwt.CustomUserDetailsService;
import com.kinexi.be.security.jwt.JwtAuthenticationEntryPoint;
import com.kinexi.be.security.jwt.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.NonNull;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final CustomUserDetailsService userDetailsService;
    private final JwtAuthenticationEntryPoint entryPoint;

    @Override
    protected void doFilterInternal(@NonNull HttpServletRequest request, @NonNull HttpServletResponse response, @NonNull FilterChain filterChain) throws ServletException, IOException {
        String jwt = extractJwtFromRequest(request);
        try {
            if (StringUtils.hasText(jwt) && jwtService.isValidToken(jwt) && SecurityContextHolder.getContext().getAuthentication() == null) {
                String email = jwtService.extractSubject(jwt);
                boolean userExists = userRepository.existsByEmail(email);
                if (userExists) {
                    CustomUserDetails userDetails = userDetailsService.loadUserByUsername(email);
                    UsernamePasswordAuthenticationToken authenticationToken = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
                    SecurityContextHolder.getContext().setAuthentication(authenticationToken);
                }
            }
        } catch (AppException e) {
            entryPoint.commence(request, response, new BadCredentialsException(e.getMessage()));
            return;
        }

        filterChain.doFilter(request, response);
    }

    private String extractJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        String tokenPrefix = "Bearer ";
        if (StringUtils.hasText(bearerToken) && bearerToken.startsWith(tokenPrefix)) {
            return bearerToken.substring(tokenPrefix.length());
        }
        return null;
    }
}
