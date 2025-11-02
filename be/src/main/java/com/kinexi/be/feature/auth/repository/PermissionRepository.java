package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.user.entity.Permission;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PermissionRepository extends CrudRepository<Permission, Long> {
    boolean existsByName(String name);

    Optional<Permission> findByName(String name);

    List<Permission> findByNameStartsWith(String prefix);
}
