package com.kinexi.be.feature.user.mapper;

import com.kinexi.be.feature.user.dto.response.admin.AdminUserDto;
import com.kinexi.be.feature.user.dto.response.external.UserPreviewDto;
import com.kinexi.be.feature.user.dto.response.external.UserResponseDto;
import com.kinexi.be.feature.user.dto.response.internal.AuthenticatedUserDto;
import com.kinexi.be.feature.user.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring", uses = {ProfileMapper.class, RoleMapper.class})
public interface UserMapper {
    @Mapping(source = "profile.avatarUrl", target = "avatarUrl")
    UserPreviewDto toPreview(User user);

    UserResponseDto toResponse(User user);

    AuthenticatedUserDto toAuth(User user);

    AdminUserDto toAdmin(User user);
}
