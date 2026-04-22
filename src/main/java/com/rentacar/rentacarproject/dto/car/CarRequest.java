package com.rentacar.rentacarproject.dto.car;

import com.rentacar.rentacarproject.enums.Color;
import com.rentacar.rentacarproject.enums.FuelType;
import com.rentacar.rentacarproject.enums.Transmission;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CarRequest {
    @NotNull(message = "Araç yılını giriniz.")
    @PositiveOrZero(message = "Araç yılı negatif olamaz")
    private Integer year;

    @NotNull(message = "Araç rengini giriniz.")
    private Color color;

    @NotBlank(message = "Araç plaka numarasını giriniz.")
    private String plateNumber;

    @NotNull(message = "Araç vites tipini giriniz.")
    private Transmission transmission;

    @NotNull(message = "Araç yakıt tipini giriniz.")
    private FuelType fuelType;

    @DecimalMin(value = "0.0", inclusive = false, message = "Fiyat 0'dan büyük olmalı.")
    @NotNull(message = "Aracın günlük fiyatını giriniz.")
    private BigDecimal dailyPrice;

    @NotBlank(message = "Araç açıklamasını giriniz.")
    private String description;

    @NotNull(message = "Araç KM giriniz.")
    @PositiveOrZero(message = "KM negatif olamaz")
    private Integer mileage;

    @NotNull(message = "Araç koltuk sayısını giriniz.")
    @PositiveOrZero(message = "Koltuk sayısı negatif olamaz")
    private Integer seatCount;

    @NotNull(message = "Araç markasını giriniz.")
    private Long brandId;
}
