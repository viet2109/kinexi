package com.kinexi.be.feature.user.mapper;

import com.kinexi.be.feature.user.dto.shared.ProfileDto;
import com.kinexi.be.feature.user.entity.Profile;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ProfileMapper {
    ProfileDto toDto(Profile profile);
}
