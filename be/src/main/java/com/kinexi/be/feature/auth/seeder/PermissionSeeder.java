package com.kinexi.be.feature.auth.seeder;

import com.kinexi.be.feature.auth.service.PermissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class PermissionSeeder implements ApplicationRunner {
    private final PermissionService permissionService;

    @Override
    public void run(ApplicationArguments args) {
        permissionService.seedPermissions();
    }
}
