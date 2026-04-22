package com.rentacar.rentacarproject.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {
    @NotBlank(message = "E-Posta adresi Zorunludur.")
    @Email(message = "Geçerli E-Posta adresi giriniz.")
    private String email;

    @NotBlank(message = "Parola Zorunludur.")
    private String password;
}
