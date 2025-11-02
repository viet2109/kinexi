package com.kinexi.be.core.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;

@RequiredArgsConstructor
@Getter
public enum ErrorCode {
    // --- Authentication & authorization ---
    UNAUTHORIZED("Unauthorized", HttpStatus.UNAUTHORIZED),
    INVALID_CREDENTIALS("Invalid credentials", HttpStatus.UNAUTHORIZED),
    TOKEN_INVALID("Invalid authentication token", HttpStatus.UNAUTHORIZED),
    TOKEN_NOT_FOUND("Token not found", HttpStatus.NOT_FOUND),
    TOKEN_EXPIRED("Authentication token expired", HttpStatus.UNAUTHORIZED),
    ACCESS_DENIED("Access denied", HttpStatus.FORBIDDEN),
    ACCOUNT_LOCKED("Account is locked", HttpStatus.FORBIDDEN),
    EMAIL_NOT_VERIFIED("Email not verified", HttpStatus.FORBIDDEN),
    TOO_MANY_LOGIN_ATTEMPTS("Too many login attempts", HttpStatus.TOO_MANY_REQUESTS),

    OAUTH2_PROCESSING_FAILED("Failed to process OAuth2 user", HttpStatus.INTERNAL_SERVER_ERROR),
    OAUTH2_PROVIDER_ERROR("OAuth2 provider error", HttpStatus.BAD_GATEWAY),

    COOKIE_NOT_FOUND("Cookie not found", HttpStatus.NOT_FOUND),
    // --- User ---
    USER_NOT_FOUND("User not found", HttpStatus.NOT_FOUND),
    USER_ALREADY_EXISTS("User already exists", HttpStatus.CONFLICT),
    USER_DEACTIVATED("User is deactivated", HttpStatus.FORBIDDEN),
    USER_BANNED("User is banned", HttpStatus.FORBIDDEN),
    USER_PROFILE_PRIVATE("User profile is private", HttpStatus.FORBIDDEN),
    USER_PROFILE_UPDATE_FORBIDDEN("Cannot update user profile", HttpStatus.FORBIDDEN),

    // --- Validation / Request ---
    BAD_REQUEST("Bad request", HttpStatus.BAD_REQUEST),
    MISSING_REQUIRED_FIELD("Missing required field", HttpStatus.BAD_REQUEST),
    VALIDATION_ERROR("Validation error", HttpStatus.UNPROCESSABLE_ENTITY),
    UNSUPPORTED_MEDIA_TYPE("Unsupported media type", HttpStatus.UNSUPPORTED_MEDIA_TYPE),
    PAYLOAD_TOO_LARGE("Payload too large", HttpStatus.PAYLOAD_TOO_LARGE),

    // --- Rate limiting / Quota ---
    RATE_LIMIT_EXCEEDED("Rate limit exceeded", HttpStatus.TOO_MANY_REQUESTS),
    QUOTA_EXCEEDED("Quota exceeded", HttpStatus.TOO_MANY_REQUESTS),

    // --- Posts & Comments ---
    POST_NOT_FOUND("Post not found", HttpStatus.NOT_FOUND),
    POST_CREATE_FORBIDDEN("Cannot create post", HttpStatus.FORBIDDEN),
    POST_EDIT_FORBIDDEN("Cannot edit post", HttpStatus.FORBIDDEN),
    POST_DELETE_FORBIDDEN("Cannot delete post", HttpStatus.FORBIDDEN),
    POST_CONTENT_INVALID("Post content invalid", HttpStatus.UNPROCESSABLE_ENTITY),
    POST_TOO_LONG("Post content too long", HttpStatus.UNPROCESSABLE_ENTITY),

    COMMENT_NOT_FOUND("Comment not found", HttpStatus.NOT_FOUND),
    COMMENT_CREATE_FORBIDDEN("Cannot create comment", HttpStatus.FORBIDDEN),
    COMMENT_EDIT_FORBIDDEN("Cannot edit comment", HttpStatus.FORBIDDEN),
    COMMENT_DELETE_FORBIDDEN("Cannot delete comment", HttpStatus.FORBIDDEN),

    // --- Reactions / Likes / Shares ---
    REACTION_TYPE_INVALID("Invalid reaction type", HttpStatus.BAD_REQUEST),
    ALREADY_REACTED("Already reacted", HttpStatus.CONFLICT),

    // --- Follow / Block / Relationship ---
    FOLLOW_SELF("Cannot follow yourself", HttpStatus.BAD_REQUEST),
    ALREADY_FOLLOWING("Already following", HttpStatus.CONFLICT),
    NOT_FOLLOWING("Not following", HttpStatus.BAD_REQUEST),
    FOLLOW_LIMIT_REACHED("Follow limit reached", HttpStatus.TOO_MANY_REQUESTS),
    USER_BLOCKED("User is blocked", HttpStatus.FORBIDDEN),
    CANNOT_INTERACT_WITH_BLOCKED_USER("Cannot interact with blocked user", HttpStatus.FORBIDDEN),

    // --- Messaging / Conversations ---
    CONVERSATION_NOT_FOUND("Conversation not found", HttpStatus.NOT_FOUND),
    MESSAGE_SEND_FORBIDDEN("Cannot send message", HttpStatus.FORBIDDEN),
    MESSAGE_CONTENT_INVALID("Message content invalid", HttpStatus.UNPROCESSABLE_ENTITY),

    // --- Media / Uploads ---
    MEDIA_UPLOAD_FAILED("Media upload failed", HttpStatus.INTERNAL_SERVER_ERROR),
    MEDIA_TYPE_NOT_SUPPORTED("Media type not supported", HttpStatus.UNSUPPORTED_MEDIA_TYPE),
    MEDIA_TOO_LARGE("Media file too large", HttpStatus.PAYLOAD_TOO_LARGE),
    MEDIA_PROCESSING_ERROR("Media processing error", HttpStatus.INTERNAL_SERVER_ERROR),
    MEDIA_DELETE_FAILED("Failed to delete media from storage provider", HttpStatus.SERVICE_UNAVAILABLE),
    STORAGE_PROVIDER_ERROR("Storage provider error", HttpStatus.SERVICE_UNAVAILABLE),

    // --- Search / Discovery ---
    SEARCH_INVALID_QUERY("Invalid search query", HttpStatus.BAD_REQUEST),

    // --- Groups / Events ---
    GROUP_NOT_FOUND("Group not found", HttpStatus.NOT_FOUND),
    GROUP_ALREADY_MEMBER("Already a member of the group", HttpStatus.CONFLICT),
    GROUP_FULL("Group is full", HttpStatus.BAD_REQUEST),
    EVENT_NOT_FOUND("Event not found", HttpStatus.NOT_FOUND),

    // --- Reporting / Moderation ---
    REPORT_REASON_INVALID("Invalid report reason", HttpStatus.BAD_REQUEST),
    CONTENT_ALREADY_REPORTED("Content already reported", HttpStatus.CONFLICT),
    MODERATION_ACTION_NOT_ALLOWED("Moderation action not allowed", HttpStatus.FORBIDDEN),
    USER_SUSPENDED("User suspended", HttpStatus.FORBIDDEN),

    // --- External systems / infra ---
    EXTERNAL_SERVICE_ERROR("External service error", HttpStatus.SERVICE_UNAVAILABLE),
    MAIL_SEND_ERROR("Failed to send email", HttpStatus.SERVICE_UNAVAILABLE),
    DATABASE_ERROR("Database error", HttpStatus.INTERNAL_SERVER_ERROR),
    INTERNAL_SERVER_ERROR("Internal server error", HttpStatus.INTERNAL_SERVER_ERROR),

    // --- Fallbacks / generic ---
    NOT_IMPLEMENTED("Not implemented", HttpStatus.NOT_IMPLEMENTED),

    UNSUPPORTED_AUTH_PROVIDER("Unsupported authentication provider", HttpStatus.BAD_REQUEST),

    FCM_SEND_FAILED("Failed to send FCM message", HttpStatus.SERVICE_UNAVAILABLE),
    FCM_SEND_INTERRUPTED("FCM send was interrupted", HttpStatus.INTERNAL_SERVER_ERROR),
    FCM_SUBSCRIPTION_FAILED("FCM topic subscription failed", HttpStatus.BAD_REQUEST),
    FCM_INVALID_TARGET("Invalid FCM target type", HttpStatus.BAD_REQUEST),


    GITHUB_EMAILS_FETCH_FAILED("Failed to fetch emails from GitHub", HttpStatus.SERVICE_UNAVAILABLE),
    GITHUB_EMAILS_PARSE_ERROR("Failed to parse GitHub emails response", HttpStatus.BAD_GATEWAY),
    GITHUB_EMAILS_NOT_FOUND("No verified email found from GitHub", HttpStatus.UNPROCESSABLE_ENTITY);

    private final String message;
    private final HttpStatus status;
}
