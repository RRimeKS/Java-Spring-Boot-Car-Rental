package com.rentacar.rentacarproject.service;

import com.rentacar.rentacarproject.dto.reservation.ReservationRequest;
import com.rentacar.rentacarproject.dto.reservation.ReservationResponse;
import com.rentacar.rentacarproject.entity.Car;
import com.rentacar.rentacarproject.entity.Reservation;
import com.rentacar.rentacarproject.entity.User;
import com.rentacar.rentacarproject.enums.ReservationStatus;
import com.rentacar.rentacarproject.enums.Role;
import com.rentacar.rentacarproject.enums.Status;
import com.rentacar.rentacarproject.exception.AppException;
import com.rentacar.rentacarproject.mapper.ReservationMapper;
import com.rentacar.rentacarproject.repository.CarRepository;
import com.rentacar.rentacarproject.repository.ReservationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final CarRepository carRepository;
    private final ReservationMapper reservationMapper;

    public List<ReservationResponse> getMyReservations(User currentUser) {
        return reservationRepository.findAllByUserId(currentUser.getId())
                .stream().map(reservationMapper::toResponse).toList();
    }

    public List<ReservationResponse> getAll() {
        return reservationRepository.findAll()
                .stream().map(reservationMapper::toResponse).toList();
    }

    public ReservationResponse findById(Long reservationId, User currentUser) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Rezervasyon bulunamadı"));

        // Sahibi ya da admin değilse engelle
        if (!reservation.getUser().getId().equals(currentUser.getId())
                && currentUser.getRole() != Role.ADMIN) {
            throw new AppException(HttpStatus.FORBIDDEN, "Bu rezervasyonu görüntüleme yetkiniz yok");
        }

        return reservationMapper.toResponse(reservation);
    }

    @Transactional
    public ReservationResponse create(ReservationRequest request, User currentUser) {
        if (!request.getPickupDate().isBefore(request.getReturnDate())) {
            throw new AppException(HttpStatus.BAD_REQUEST,
                    "Teslim alış tarihi iade tarihinden önce olmalıdır");
        }

        if (request.getPickupDate().isBefore(LocalDateTime.now())) {
            throw new AppException(HttpStatus.BAD_REQUEST,
                    "Teslim alış tarihi geçmişte olamaz");
        }

        Car car = carRepository.findById(request.getCarId())
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Araç bulunamadı."));

        if (car.getStatus() != Status.AVAILABLE) {
            throw new AppException(HttpStatus.CONFLICT, "Bu araç şu an müsait değil");
        }

        if (reservationRepository.existsOverlappingReservation(
                request.getCarId(),
                request.getPickupDate(),
                request.getReturnDate())) {
            throw new AppException(HttpStatus.CONFLICT,
                    "Bu araç seçilen tarihler için zaten rezerve edilmiş");
        }

        long days = ChronoUnit.DAYS.between(request.getPickupDate(), request.getReturnDate());
        BigDecimal totalPrice = car.getDailyPrice().multiply(BigDecimal.valueOf(days));

        Reservation reservation = reservationMapper.toEntity(request);
        reservation.setCar(car);
        reservation.setUser(currentUser);
        reservation.setTotalPrice(totalPrice);
        reservation.setStatus(ReservationStatus.CONFIRMED);

        car.setStatus(Status.RESERVED);
        carRepository.save(car);

        Reservation saved = reservationRepository.save(reservation);
        return reservationMapper.toResponse(saved);
    }

    @Transactional
    public void cancel(Long reservationId, User currentUser) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Rezervasyon bulunamadı"));

        // Sahibi ya da admin değilse engelle
        if (!reservation.getUser().getId().equals(currentUser.getId())
                && currentUser.getRole() != Role.ADMIN) {
            throw new AppException(HttpStatus.FORBIDDEN, "Bu rezervasyonu iptal yetkiniz yok");
        }

        // Zaten iptal edilmişse engelle
        if (reservation.getStatus() == ReservationStatus.CANCELLED) {
            throw new AppException(HttpStatus.CONFLICT, "Bu rezervasyon zaten iptal edilmiş");
        }

        // Geçmiş rezervasyonlar iptal edilemez
        if (reservation.getPickupDate().isBefore(LocalDateTime.now())) {
            throw new AppException(HttpStatus.BAD_REQUEST,
                    "Geçmiş tarihli bir rezervasyon iptal edilemez");
        }

        reservation.setStatus(ReservationStatus.CANCELLED);
        reservationRepository.save(reservation);

        // Aracı tekrar müsait yap (başka aktif rezervasyonu yoksa)
        Car car = reservation.getCar();
        boolean hasOtherActive = reservationRepository.existsOverlappingReservation(
                car.getId(),
                LocalDateTime.now(),
                LocalDateTime.now().plusYears(10));
        if (!hasOtherActive) {
            car.setStatus(Status.AVAILABLE);
            carRepository.save(car);
        }
    }
}
