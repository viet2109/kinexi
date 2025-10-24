package com.kinexi.be.infra.messaging.fcm;

import com.google.api.core.ApiFuture;
import com.google.firebase.messaging.*;
import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class FirebaseMessagingService {

    private final FirebaseMessaging firebaseMessaging;

    @Async
    public CompletableFuture<String> sendNotification(NotificationRequest request) {
        Message message = buildMessage(request);
        ApiFuture<String> future = firebaseMessaging.sendAsync(message);

        return CompletableFuture.supplyAsync(() -> {
            try {
                String response = future.get();
                log.info("FCM notification sent successfully: {}", response);
                return response;
            } catch (InterruptedException | ExecutionException e) {
                log.error("FCM notification send failed: {}", e.getMessage());
                Thread.currentThread().interrupt();
                throw new RuntimeException("FCM send failed", e);
            }
        });
    }

    @Async
    public CompletableFuture<BatchResponse> sendBatch(List<NotificationRequest> requests) {
        List<Message> messages = requests.stream().map(this::buildMessage).collect(Collectors.toList());

        ApiFuture<BatchResponse> future = firebaseMessaging.sendEachAsync(messages);

        return CompletableFuture.supplyAsync(() -> {
            try {
                BatchResponse response = future.get();
                log.info("FCM batch sent: success={}, failure={}", response.getSuccessCount(), response.getFailureCount());
                return response;
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
                throw new AppException(ErrorCode.FCM_SEND_INTERRUPTED);
            } catch (ExecutionException e) {
                log.error("FCM batch send failed: {}", e.getMessage(), e);
                throw new AppException(ErrorCode.FCM_SEND_FAILED);
            }
        });
    }

    private Message buildMessage(NotificationRequest request) {
        Map<String, String> data = Optional.ofNullable(request.getData()).orElse(Collections.emptyMap());

        Notification notification = Notification.builder().setTitle(request.getTitle()).setBody(request.getBody()).build();

        Message.Builder messageBuilder = Message.builder().setNotification(notification).putAllData(mergeWithDefaultData(data, request.getTitle(), request.getBody()));

        switch (request.getTargetType()) {
            case TOPIC -> messageBuilder.setTopic(request.getTargetValue());
            case TOKEN -> messageBuilder.setToken(request.getTargetValue());
            default -> throw new AppException(ErrorCode.FCM_INVALID_TARGET);
        }

        return messageBuilder.build();
    }

    public void subscribeToTopic(List<String> tokens, String topic) throws FirebaseMessagingException {
        if (tokens == null || tokens.isEmpty()) {
            log.warn("No tokens provided for topic subscription.");
            return;
        }
        firebaseMessaging.subscribeToTopic(tokens, topic);
        log.info("Subscribed {} tokens to topic '{}'", tokens.size(), topic);
    }

    public void unsubscribeFromTopic(List<String> tokens, String topic) throws FirebaseMessagingException {
        if (tokens == null || tokens.isEmpty()) {
            log.warn("No tokens provided for topic unsubscription.");
            return;
        }
        firebaseMessaging.unsubscribeFromTopic(tokens, topic);
        log.info("Unsubscribed {} tokens from topic '{}'", tokens.size(), topic);
    }

    private Map<String, String> mergeWithDefaultData(Map<String, String> data, String title, String body) {
        Map<String, String> merged = new HashMap<>(data);
        merged.put("title", title);
        merged.put("body", body);
        return merged;
    }
}
