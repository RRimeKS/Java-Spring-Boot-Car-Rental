package com.rentacar.rentacarproject.mapper;

import com.rentacar.rentacarproject.dto.car.CarRequest;
import com.rentacar.rentacarproject.dto.car.CarResponse;
import com.rentacar.rentacarproject.entity.Car;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(componentModel = "spring", nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
public interface CarMapper {

    // === REQUEST → ENTITY (create için) ===
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "brand", ignore = true)
    @Mapping(target = "status", ignore = true)
    Car toEntity(CarRequest request);

    // === ENTITY → RESPONSE ===
    @Mapping(target = "brand.id", source = "brand.id")
    @Mapping(target = "brand.name", source = "brand.name")
    CarResponse toResponse(Car car);

    // === UPDATE (mevcut car korunur, status dahil) ===
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "brand", ignore = true)
    @Mapping(target = "status", ignore = true)
    void updateEntityFromRequest(CarRequest request, @MappingTarget Car car);
}
