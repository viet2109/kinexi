package com.kinexi.be.infra.external.storage.impl;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.kinexi.be.core.exception.AppException;
import com.kinexi.be.core.exception.ErrorCode;
import com.kinexi.be.infra.external.storage.StorageService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class CloudinaryStorageService implements StorageService {
    private final Cloudinary cloudinary;

    @Value("${storage.cloudinary.cloud-folder}")
    private String folderName;

    @Override
    public void upload(InputStream data, long size, String contentType, String originFileName) {
        Map<?, ?> options = ObjectUtils.asMap(
                "resource_type", "auto",
                "folder", folderName
        );
        try {
            cloudinary.uploader().upload(data, options);
            log.info("Upload file: {}", originFileName);
        } catch (IOException e) {
            log.error("Failed to upload file: {}", originFileName, e);
            throw new AppException(ErrorCode.MEDIA_UPLOAD_FAILED);
        }
    }

    @Override
    public void delete(String key) {
        try {
            cloudinary.uploader().destroy(key, ObjectUtils.emptyMap());
            log.info("Delete key: {}", key);
        } catch (IOException e) {
            log.error("Failed to delete key: {}", key, e);
            throw new AppException(ErrorCode.MEDIA_DELETE_FAILED);
        }
    }
}
