package com.kinexi.be.feature.user.mapper;

import com.kinexi.be.feature.user.dto.shared.RoleDto;
import com.kinexi.be.feature.user.entity.Role;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring", uses = {PermissionMapper.class})
public interface RoleMapper {
    RoleDto toDto(Role role);
}
