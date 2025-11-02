package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.auth.entity.ResetPasswordToken;
import com.kinexi.be.feature.auth.repository.base.BaseTokenRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResetPasswordTokenRepository extends BaseTokenRepository<ResetPasswordToken> {
}
