package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.auth.entity.RefreshToken;
import com.kinexi.be.feature.auth.repository.base.BaseTokenRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RefreshTokenRepository extends BaseTokenRepository<RefreshToken> {
}
