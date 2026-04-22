package com.rentacar.rentacarproject.repository;

import com.rentacar.rentacarproject.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

    @Query("""
        SELECT COUNT(r) > 0 FROM Reservation r
        WHERE r.car.id = :carId
        AND r.status IN ('CONFIRMED', 'ACTIVE')
        AND r.pickupDate < :returnDate
        AND r.returnDate > :pickupDate
    """)
    boolean existsOverlappingReservation(
            @Param("carId") Long carId,
            @Param("pickupDate") LocalDateTime pickupDate,
            @Param("returnDate") LocalDateTime returnDate);

    List<Reservation> findAllByUserId(Long userId);
}
