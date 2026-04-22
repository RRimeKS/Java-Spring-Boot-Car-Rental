package com.rentacar.rentacarproject.dto.reservation;

import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class ReservationRequest {
    @NotNull(message = "Araç seçiniz")
    private Long carId;

    @NotNull(message = "Araç teslim alış tarihi giriniz.")
    @Future(message = "Teslim alış tarihi gelecekte olmalıdır")
    private LocalDateTime pickupDate;

    @NotNull(message = "Araç teslim ediş tarihi giriniz.")
    @Future(message = "İade tarihi gelecekte olmalıdır")
    private LocalDateTime returnDate;
}
