package com.kinexi.be.feature.user.repository;

import com.kinexi.be.feature.user.entity.User;
import com.kinexi.be.feature.user.enums.AuthProvider;
import com.kinexi.be.feature.user.enums.UserStatus;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends CrudRepository<User, Long> {
    Optional<User> findByEmail(String email);

    Optional<User> findByEmailAndStatus(String email, UserStatus status);

    Optional<User> findByAuthProviderAndEmail(AuthProvider authProvider, String email);

    boolean existsByEmail(String email);
}
