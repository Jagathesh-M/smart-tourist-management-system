package com.example.tourist.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.example.tourist.model.Destination;
import com.example.tourist.repository.DestinationRepository;

@RestController
@RequestMapping("/api/destinations")
@CrossOrigin(origins = "*")
public class DestinationController {

    @Autowired
    private DestinationRepository repo;

    @GetMapping
    public List<Destination> getAllDestinations() {
        return repo.findAll();
    }
}