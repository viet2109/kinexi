package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.user.entity.Role;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RoleRepository extends CrudRepository<Role, Long> {
    boolean existsByName(String name);
    Optional<Role> findByName(String name);
}
