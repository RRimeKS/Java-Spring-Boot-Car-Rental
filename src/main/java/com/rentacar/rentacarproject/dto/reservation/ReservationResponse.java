package com.rentacar.rentacarproject.dto.reservation;

import com.rentacar.rentacarproject.enums.ReservationStatus;
import com.rentacar.rentacarproject.enums.Status;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class ReservationResponse {
    private Long id;
    private BigDecimal totalPrice;
    private UserSummary user;
    private CarSummary car;
    private LocalDateTime pickupDate;
    private LocalDateTime returnDate;
    private ReservationStatus status;

    @Data
    @Builder
    public static class UserSummary {
        private Long id;
        private String firstName;
        private String lastName;
        private String phoneNumber;
        private String email;
    }

    @Data
    @Builder
    public static class CarSummary {
        private Long id;
        private String plateNumber;
        private String transmission;
        private String fuelType;
        private Status status;
    }
}
