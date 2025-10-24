package com.kinexi.be.core.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;

@Slf4j
@Configuration
public class CorsConfig {

    @Value("${app.origin-patterns}")
    private String originPatterns;

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        log.info("CORS Origin Patterns: {}", Arrays.toString(originPatterns.split(",")));
        CorsConfiguration corsConfiguration = new CorsConfiguration();
        corsConfiguration.setAllowedOriginPatterns(Arrays.stream(originPatterns.split(",")).toList());
        corsConfiguration.setAllowedMethods(Stream.of(HttpMethod.values()).map(HttpMethod::name).toList());
        corsConfiguration.setAllowedHeaders(List.of("*"));
        corsConfiguration.setAllowCredentials(true);
        corsConfiguration.setMaxAge(3600L);
        return request -> corsConfiguration;
    }
}
