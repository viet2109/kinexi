package com.kinexi.be.infra.messaging.fcm;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.messaging.FirebaseMessaging;
import org.springframework.beans.factory.BeanCreationException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.IOException;
import java.io.InputStream;

@Configuration
public class FirebaseConfig {
    @Value("${firebase.credentials.path}")
    private String serviceAccountPath;

    @Bean
    public FirebaseApp firebaseApp() {
        if (FirebaseApp.getApps().isEmpty()) {
            try (InputStream is = this.getClass().getClassLoader().getResourceAsStream(serviceAccountPath);) {
                if (is == null) {
                    throw new BeanCreationException("firebaseApp",
                            "Service account JSON file not found: " + serviceAccountPath);
                }
                return FirebaseApp.initializeApp(
                        FirebaseOptions
                                .builder()
                                .setCredentials(GoogleCredentials.fromStream(is))
                                .build()
                );
            } catch (IOException e) {
                throw new BeanCreationException("firebaseApp",
                        "Failed to initialize FirebaseApp from credentials: " + serviceAccountPath, e);
            }
        }
        return FirebaseApp.getInstance();
    }

    @Bean
    public FirebaseMessaging firebaseMessaging(FirebaseApp app) {
        return FirebaseMessaging.getInstance(app);
    }
}
