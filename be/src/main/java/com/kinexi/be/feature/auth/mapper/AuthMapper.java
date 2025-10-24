package com.kinexi.be.feature.auth.mapper;

import com.kinexi.be.feature.auth.dto.request.RegisterRequest;
import com.kinexi.be.feature.user.entity.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AuthMapper {
    User requestToEntity(RegisterRequest request);
}
