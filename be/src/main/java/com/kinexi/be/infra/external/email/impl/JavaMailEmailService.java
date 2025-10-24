package com.kinexi.be.infra.external.email.impl;

import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import com.kinexi.be.infra.external.email.EmailService;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.thymeleaf.context.Context;
import org.thymeleaf.spring6.SpringTemplateEngine;

import java.nio.charset.StandardCharsets;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class JavaMailEmailService implements EmailService {
    private final JavaMailSender mailSender;
    private final SpringTemplateEngine templateEngine;

    @Value("${app.email.from}")
    private String fromEmail;

    @Override
    public void sendSimple(String to, String subject, String text) {
        sendInternal(to, subject, text, false, null, null, null);
    }

    @Override
    public void sendHtml(String to, String subject, String html) {
        sendInternal(to, subject, html, true, null, null, null);
    }

    @Override
    public void sendTemplate(String to, String subject, String templateName, Map<String, Object> variables) {
        Context context = new Context();
        context.setVariables(variables);
        String html = templateEngine.process(templateName, context);
        sendHtml(to, subject, html);
    }

    @Override
    public void sendWithAttachment(String to, String subject, String html, byte[] attachment, String filename) {
        sendInternal(to, subject, html, true, attachment, filename, "application/octet-stream");
    }

    private void sendInternal(String to, String subject, String body, boolean isHtml, byte[] attachment, String filename, String contentType) {
        MimeMessage message = mailSender.createMimeMessage();
        log.info("From email: {}", fromEmail);
        try {
            MimeMessageHelper helper = new MimeMessageHelper(message, attachment != null && attachment.length > 0, StandardCharsets.UTF_8.name());
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(body, isHtml);
            if (attachment != null && attachment.length > 0 && StringUtils.hasText(filename)) {
                helper.addAttachment(filename, new ByteArrayResource(attachment), contentType);
            }
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new AppException(ErrorCode.MAIL_SEND_ERROR);
        }
    }
}