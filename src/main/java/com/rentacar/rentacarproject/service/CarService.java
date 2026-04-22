package com.rentacar.rentacarproject.service;

import com.rentacar.rentacarproject.dto.car.CarRequest;
import com.rentacar.rentacarproject.dto.car.CarResponse;
import com.rentacar.rentacarproject.entity.Brand;
import com.rentacar.rentacarproject.entity.Car;
import com.rentacar.rentacarproject.enums.Status;
import com.rentacar.rentacarproject.exception.AppException;
import com.rentacar.rentacarproject.mapper.CarMapper;
import com.rentacar.rentacarproject.repository.BrandRepository;
import com.rentacar.rentacarproject.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CarService {
    private final CarRepository carRepository;
    private final BrandRepository brandRepository;
    private final CarMapper carMapper;

    public List<CarResponse> getAll(){
        return carRepository.findAll().stream().map(carMapper::toResponse).toList();
    }

    public CarResponse getOne(Long id){
        Car car = carRepository.findById(id).orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Araç bulunamadı"));
        return carMapper.toResponse(car);
    }

    public List<CarResponse> getAllAvailableForReservation(LocalDateTime pickupDate, LocalDateTime returnDate) {
        if (!pickupDate.isBefore(returnDate)) {
            throw new AppException(HttpStatus.BAD_REQUEST,
                    "Teslim alış tarihi iade tarihinden önce olmalıdır");
        }

        return carRepository.findAllAvailableForReservation(pickupDate, returnDate)
                .stream()
                .map(carMapper::toResponse)
                .toList();
    }

    @Transactional
    public CarResponse create(CarRequest request){
        if (carRepository.existsByPlateNumber(request.getPlateNumber())){
            throw new AppException(HttpStatus.CONFLICT, "Bu plakaya sahip bir araç zaten kayıtlı.");
        }

        Brand brand = brandRepository.findById(request.getBrandId())
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Marka bulunamadı."));


        Car car = carMapper.toEntity(request);
        car.setBrand(brand);
        car.setStatus(Status.AVAILABLE);

        Car savedCar = carRepository.save(car);

        return carMapper.toResponse(savedCar);
    }

    @Transactional
    public void delete(Long id){
        Car car = carRepository.findById(id).orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Araç bulunamadı"));

        if (car.getStatus().equals(Status.RESERVED)|| car.getStatus().equals(Status.RENTED)){
            throw new AppException(HttpStatus.CONFLICT, "Bu araç şuanda rezerve edilmiş durumda.");
        }

        car.setDeleted(true);
        carRepository.save(car);
    }

    @Transactional
    public CarResponse update(Long carId, CarRequest request){
        Car car = carRepository.findById(carId).orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Araç bulunamadı"));

        if (!car.getPlateNumber().equals(request.getPlateNumber()) && carRepository.existsByPlateNumberAndIsDeletedFalse(request.getPlateNumber()) ){
            throw new AppException(HttpStatus.CONFLICT, "Bu plakaya sahip bir araç zaten kayıtlı.");
        }

        if (!car.getBrand().getId().equals(request.getBrandId())){
            Brand brand = brandRepository.findById(request.getBrandId())
                    .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Marka bulunamadı."));
            car.setBrand(brand);
        }

        carMapper.updateEntityFromRequest(request, car);
        carRepository.save(car);

        return carMapper.toResponse(car);
    }

}
