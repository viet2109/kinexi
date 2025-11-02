package com.kinexi.be.feature.auth.service;

import com.kinexi.be.core.annotation.ResourcePermissions;
import com.kinexi.be.feature.auth.repository.PermissionRepository;
import com.kinexi.be.feature.auth.repository.RoleRepository;
import com.kinexi.be.feature.user.entity.Permission;
import com.kinexi.be.feature.user.entity.Role;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.ClassPathScanningCandidateComponentProvider;
import org.springframework.core.type.filter.AnnotationTypeFilter;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.util.HashSet;
import java.util.Set;

@Slf4j
@Service
@RequiredArgsConstructor
public class PermissionService {
    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;

    private static final String BASE_PACKAGE = "com.kinexi.be.feature";

    @Transactional
    public void seedPermissions() {
        seedFromAnnotations();
    }

    private void seedFromAnnotations() {
        ClassPathScanningCandidateComponentProvider scanner = new ClassPathScanningCandidateComponentProvider(false);
        scanner.addIncludeFilter(new AnnotationTypeFilter(ResourcePermissions.class));
        scanner.findCandidateComponents(BASE_PACKAGE).forEach(beanDefinition -> {
            try {
                Class<?> cls = Class.forName(beanDefinition.getBeanClassName());
                ResourcePermissions resourcePermissions = cls.getAnnotation(ResourcePermissions.class);
                if (resourcePermissions != null) {
                    String resource = resourcePermissions.resource();
                    for (ResourcePermissions.Permission permission : resourcePermissions.value()) {
                        Set<Permission> permissions = new HashSet<>();
                        String action = permission.action().name().toLowerCase();
                        String ownership = permission.ownership().name().toLowerCase();
                        String description = permission.description();
                        if (permission.visibility().length == 0) {
                            String permName = build(resource, action, ownership);
                            Permission per = createPermission(permName, description);
                            permissions.add(per);
                        } else {
                            for (ResourcePermissions.Visibility visibility : permission.visibility()) {
                                String scope = ownership + "_" + visibility.name().toLowerCase();
                                String permName = build(resource, action, scope);
                                Permission per = createPermission(permName, description);
                                permissions.add(per);
                            }
                        }

                        for (ResourcePermissions.Role role : permission.roles()) {
                            if (role == ResourcePermissions.Role.ALL) {
                                for (ResourcePermissions.Role r : ResourcePermissions.Role.values()) {
                                    if (r != ResourcePermissions.Role.ALL) {
                                        String roleNameAll = r.name().toLowerCase();
                                        String roleDescription = r.getDescription();
                                        createRole(roleNameAll, roleDescription, permissions);
                                    }
                                }
                            } else {
                                String roleName = role.name().toLowerCase();
                                String roleDescription = role.getDescription();
                                createRole(roleName, roleDescription, permissions);
                            }
                        }
                    }
                }
            } catch (ClassNotFoundException e) {
                log.error("Class not found while scanning ResourcePermissions: {}", beanDefinition.getBeanClassName(), e);
            } catch (Exception e) {
                log.error("Error scanning ResourcePermissions for {}: {}", beanDefinition.getBeanClassName(), e.getMessage(), e);
            }
        });
    }

    private String build(String resource, String action, String scope) {
        if (!StringUtils.hasText(scope)) return resource + ":" + action;
        return resource + ":" + action + ":" + scope;
    }

    private Permission createPermission(String name, String description) {
        return permissionRepository.findByName(name).orElse(permissionRepository.save(
                Permission
                        .builder()
                        .name(name)
                        .description(StringUtils.hasText(description) ? description : "Auto-generated permission")
                        .build()
        ));
    }

    private void createRole(String name, String description, Set<Permission> permissions) {
        roleRepository.findByName(name).ifPresentOrElse(role -> {
            role.getPermissions().addAll(permissions);
            roleRepository.save(role);
        }, () -> roleRepository.save(
                Role
                        .builder()
                        .name(name)
                        .permissions(new HashSet<>(permissions))
                        .description(StringUtils.hasText(description) ? description : "Auto-generated role")
                        .build()
        ));
    }
}
