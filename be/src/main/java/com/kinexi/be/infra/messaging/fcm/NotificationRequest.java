package com.kinexi.be.infra.messaging.fcm;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Builder
@Data
public class NotificationRequest {
    private TargetType targetType;
    private String targetValue;
    private String title;
    private String body;
    private Map<String, String> data;

    public enum TargetType {
        TOKEN,
        TOPIC
    }
}
