package com.kinexi.be.infra.external.storage;

import java.io.InputStream;

public interface StorageService {
    void upload(InputStream data, long size, String contentType, String originFileName);

    void delete(String key);
}
