package com.rentacar.rentacarproject.dto.car;

import com.rentacar.rentacarproject.enums.Color;
import com.rentacar.rentacarproject.enums.FuelType;
import com.rentacar.rentacarproject.enums.Status;
import com.rentacar.rentacarproject.enums.Transmission;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class CarResponse {
    private Long id;
    private Integer year;
    private Color color;
    private String plateNumber;
    private Transmission transmission;
    private FuelType fuelType;
    private BigDecimal dailyPrice;
    private Status status;
    private String description;
    private Integer mileage;
    private Integer seatCount;
    private String imageUrl;
    private BrandSummary brand;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    public static class BrandSummary {
        private Long id;
        private String name;
    }
}
