package com.rentacar.rentacarproject.controller;

import com.rentacar.rentacarproject.dto.brand.BrandRequest;
import com.rentacar.rentacarproject.dto.brand.BrandResponse;
import com.rentacar.rentacarproject.service.BrandService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/brand")
@RequiredArgsConstructor
public class BrandController {
    private final BrandService brandService;

    @GetMapping("/all")
    public ResponseEntity<List<BrandResponse>> getAll(){
        return ResponseEntity.ok(brandService.getAll());
    }

    @GetMapping("/detail/{brandId}")
    public ResponseEntity<BrandResponse> findById(@PathVariable Long brandId){
        return ResponseEntity.ok(brandService.findById(brandId));
    }

    @PostMapping("/create")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BrandResponse> create(@Valid @RequestBody BrandRequest request){
        return ResponseEntity.status(HttpStatus.CREATED).body(brandService.create(request));
    }

    @PutMapping("/{brandId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<BrandResponse> update(@PathVariable Long brandId, @Valid @RequestBody BrandRequest request){
        return ResponseEntity.ok(brandService.update(brandId, request));
    }

    @DeleteMapping("/{brandId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> delete(@PathVariable Long brandId){
        brandService.delete(brandId);
        return ResponseEntity.noContent().build();
    }
}
