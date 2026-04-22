package com.rentacar.rentacarproject.dto.auth;

import com.rentacar.rentacarproject.entity.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class RegisterResponse {
    private long id;
    private String firstName;
    private String lastName;

    @NotBlank(message = "E-Posta adresi Zorunludur.")
    @Email(message = "Geçerli E-Posta adresi giriniz.")
    private String email;
    
    private String role;
    private LocalDateTime createdAt;

    public static RegisterResponse from(User user){
        return RegisterResponse.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .role(user.getRole().toString())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
