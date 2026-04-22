package com.rentacar.rentacarproject.mapper;

import com.rentacar.rentacarproject.dto.brand.BrandRequest;
import com.rentacar.rentacarproject.dto.brand.BrandResponse;
import com.rentacar.rentacarproject.entity.Brand;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface BrandMapper {

    // === REQUEST → ENTITY (create için) ===
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    Brand toEntity(BrandRequest request);

    // === ENTITY → RESPONSE (list/get için) ===
    BrandResponse toResponse(Brand brand);

    // === REQUEST → MEVCUT ENTITY (update için) ===
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateEntityFromRequest(BrandRequest request, @MappingTarget Brand brand);
}
