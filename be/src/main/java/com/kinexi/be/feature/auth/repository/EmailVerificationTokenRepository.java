package com.kinexi.be.feature.auth.repository;

import com.kinexi.be.feature.auth.entity.EmailVerificationToken;
import com.kinexi.be.feature.auth.repository.base.BaseTokenRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmailVerificationTokenRepository extends BaseTokenRepository<EmailVerificationToken> {
}
