package com.rentacar.rentacarproject.dto.brand;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BrandRequest {

    @NotBlank(message = "Marka adı giriniz.")
    private String name;
}
