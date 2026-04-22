package com.rentacar.rentacarproject.dto.brand;

import com.rentacar.rentacarproject.entity.Brand;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class BrandResponse {
    private Long id;
    private String name;
    private LocalDateTime createdAt;

    public static BrandResponse from(Brand brand){
        return BrandResponse.builder()
                .id(brand.getId())
                .name(brand.getName())
                .createdAt(brand.getCreatedAt())
                .build();
    }
}
