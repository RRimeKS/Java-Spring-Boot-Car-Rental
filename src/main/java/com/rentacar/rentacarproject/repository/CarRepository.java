package com.rentacar.rentacarproject.repository;

import com.rentacar.rentacarproject.entity.Car;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.web.bind.annotation.PathVariable;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface CarRepository extends JpaRepository<Car, Long> {
    @EntityGraph(attributePaths = {"brand"})
    List<Car> findAll();

    @EntityGraph(attributePaths = {"brand"})
    Optional<Car> findById(Long id);

    boolean existsByBrandIdAndIsDeletedFalse(Long brandId);

    boolean existsByPlateNumber(String plateNumber);
    boolean existsByPlateNumberAndIsDeletedFalse(String plateNumber);

    @Query("""
      SELECT c FROM Car c
      WHERE NOT EXISTS (
          SELECT 1 FROM Reservation r
          WHERE r.car = c
          AND r.status IN ('CONFIRMED', 'ACTIVE')
          AND r.pickupDate < :returnDate
          AND r.returnDate > :pickupDate
      )
  """)
    List<Car> findAllAvailableForReservation(
            @Param("pickupDate") LocalDateTime pickupDate,
            @Param("returnDate") LocalDateTime returnDate);

}
