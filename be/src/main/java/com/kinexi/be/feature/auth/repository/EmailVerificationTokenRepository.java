package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.auth.entity.EmailVerificationToken;
import com.kinexi.be.feature.user.entity.User;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmailVerificationTokenRepository extends CrudRepository<EmailVerificationToken, Long> {
    Optional<EmailVerificationToken> findByToken(String token);

    void deleteAllByUser(User user);
}
