package com.kinexi.be.feature.user.mapper;

import com.kinexi.be.feature.user.dto.request.DeviceTokenRequest;
import com.kinexi.be.feature.user.entity.DeviceToken;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface DeviceTokenMapper {
    DeviceToken dtoToEntity(DeviceTokenRequest request);
}
