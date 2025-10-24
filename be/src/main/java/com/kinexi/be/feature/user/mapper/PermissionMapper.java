package com.kinexi.be.feature.user.mapper;

import com.kinexi.be.feature.user.dto.shared.PermissionDto;
import com.kinexi.be.feature.user.entity.Permission;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PermissionMapper {
    PermissionDto toDto(Permission permission);
}
