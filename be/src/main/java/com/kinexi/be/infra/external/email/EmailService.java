package com.kinexi.be.infra.external.email;

import java.util.Map;

public interface EmailService {
    void sendSimple(String to, String subject, String text);

    void sendHtml(String to, String subject, String html);

    void sendTemplate(String to, String subject, String templateName, Map<String, Object> variables);

    void sendWithAttachment(String to, String subject, String html, byte[] attachment, String filename);
}
