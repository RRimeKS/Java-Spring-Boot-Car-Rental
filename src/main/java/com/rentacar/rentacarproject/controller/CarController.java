package com.rentacar.rentacarproject.controller;

import com.rentacar.rentacarproject.dto.car.CarRequest;
import com.rentacar.rentacarproject.dto.car.CarResponse;
import com.rentacar.rentacarproject.service.CarService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/car")
@RequiredArgsConstructor
public class CarController {
    private final CarService carService;

    @GetMapping("/all")
    public ResponseEntity<List<CarResponse>> getAll(){
        return ResponseEntity.ok(carService.getAll());
    }

    @GetMapping("/detail/{carId}")
    public ResponseEntity<CarResponse> getOne(@PathVariable Long carId){
        return ResponseEntity.ok(carService.getOne(carId));
    }

    @GetMapping("/available")
    public ResponseEntity<List<CarResponse>> getAvailable(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime pickupDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime returnDate) {
        return ResponseEntity.ok(carService.getAllAvailableForReservation(pickupDate, returnDate));
    }

    @PostMapping("/create")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CarResponse> create(@Valid @RequestBody CarRequest request){
        return ResponseEntity.status(HttpStatus.CREATED).body(carService.create(request));
    }

    @DeleteMapping("/{carId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long carId){
        carService.delete(carId);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{carId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<CarResponse> update(@PathVariable Long carId, @Valid @RequestBody CarRequest request){
        return ResponseEntity.ok(carService.update(carId, request));
    }
}
