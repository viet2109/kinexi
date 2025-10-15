package com.kinexi.be.infra.external.storage.config;

import com.cloudinary.Cloudinary;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CloudinaryConfig {

    @Value("${storage.cloudinary.cloud-name}")
    private String cloudName;
    @Value("${storage.cloudinary.api-key}")
    private String apiKey;
    @Value("${storage.cloudinary.api-secret}")
    private String apiSecret;

    @Bean
    public Cloudinary cloudinary() {
        return new Cloudinary(String.format("cloudinary://%s:%s@%s", apiKey, apiSecret, cloudName));
    }
}
