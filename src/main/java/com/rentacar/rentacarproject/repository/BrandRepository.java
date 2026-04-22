package com.rentacar.rentacarproject.repository;

import com.rentacar.rentacarproject.entity.Brand;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface BrandRepository extends JpaRepository<Brand, Long> {

    boolean existsByName(String name);
    Optional<Brand> findByName(String name);

    @Query(value = "SELECT * FROM brands WHERE name = :name", nativeQuery = true)
    Optional<Brand> findByNameIncludingDeleted(@Param("name") String name);
}
