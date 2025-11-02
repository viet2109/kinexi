package com.kinexi.be.feature.auth.entity;

import com.kinexi.be.feature.auth.entity.base.BaseToken;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Entity
@Table(name = "refresh_tokens")
@SuperBuilder
@NoArgsConstructor
public class RefreshToken extends BaseToken {
}
