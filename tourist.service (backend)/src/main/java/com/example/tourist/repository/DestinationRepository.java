package com.example.tourist.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.tourist.model.Destination;

public interface DestinationRepository extends JpaRepository<Destination, Long> {
}