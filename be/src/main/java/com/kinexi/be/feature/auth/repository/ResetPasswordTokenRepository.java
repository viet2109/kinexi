package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.auth.entity.ResetPasswordToken;
import com.kinexi.be.feature.user.entity.User;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ResetPasswordTokenRepository extends CrudRepository<ResetPasswordToken, Long> {
    List<ResetPasswordToken> findByToken(String token);

    void deleteAllByUser(User user);
}
