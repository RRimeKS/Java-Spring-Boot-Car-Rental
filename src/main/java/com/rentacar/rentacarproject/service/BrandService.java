package com.rentacar.rentacarproject.service;

import com.rentacar.rentacarproject.dto.brand.BrandRequest;
import com.rentacar.rentacarproject.dto.brand.BrandResponse;
import com.rentacar.rentacarproject.entity.Brand;
import com.rentacar.rentacarproject.exception.AppException;
import com.rentacar.rentacarproject.mapper.BrandMapper;
import com.rentacar.rentacarproject.repository.BrandRepository;
import com.rentacar.rentacarproject.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BrandService {

    private final CarRepository carRepository;
    private final BrandRepository brandRepository;
    private final BrandMapper brandMapper;

    public List<BrandResponse> getAll() {
        return brandRepository.findAll().stream()
                .map(brandMapper::toResponse)
                .toList();
    }

    public BrandResponse findById(Long brandId) {
        Brand brand = brandRepository.findById(brandId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Marka bulunamadı."));
        return brandMapper.toResponse(brand);
    }

    @Transactional
    public BrandResponse create(BrandRequest request) {
        if (brandRepository.existsByName(request.getName())) {
            throw new AppException(HttpStatus.CONFLICT, "Bu marka adı zaten kullanılıyor.");
        }

        Brand brand = brandMapper.toEntity(request);
        return brandMapper.toResponse(brandRepository.save(brand));
    }

    @Transactional
    public BrandResponse update(Long brandId, BrandRequest request) {
        Brand brand = brandRepository.findById(brandId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Marka bulunamadı."));

        if (!brand.getName().equals(request.getName())
                && brandRepository.existsByName(request.getName())) {
            throw new AppException(HttpStatus.CONFLICT, "Bu marka adı zaten kullanılıyor.");
        }

        brandMapper.updateEntityFromRequest(request, brand);
        brandRepository.save(brand);
        return brandMapper.toResponse(brand);
    }

    @Transactional
    public void delete(Long brandId) {
        Brand brand = brandRepository.findById(brandId)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Marka bulunamadı."));

        if (carRepository.existsByBrandIdAndIsDeletedFalse(brandId)) {
            throw new AppException(HttpStatus.CONFLICT,
                    "Bu markaya bağlı araçlar var. Önce araçları silin.");
        }

        brand.setDeleted(true);
        brandRepository.save(brand);
    }
}
