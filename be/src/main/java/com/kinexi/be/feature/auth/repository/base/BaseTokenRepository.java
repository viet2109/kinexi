package com.kinexi.be.feature.auth.repository.base;

import com.kinexi.be.feature.auth.entity.base.BaseToken;
import com.kinexi.be.feature.user.entity.User;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.NoRepositoryBean;

import java.util.Optional;

@NoRepositoryBean
public interface BaseTokenRepository<T extends BaseToken> extends CrudRepository<T, Long> {
    Optional<T> findByToken(String token);

    void deleteAllByUser(User user);

    void deleteByToken(String token);
}
