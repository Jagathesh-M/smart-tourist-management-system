package com.example.tourist.controller;

import com.example.tourist.model.Booking;
import com.example.tourist.repository.BookingRepository;

import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingRepository repository;

    public BookingController(BookingRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public Booking createBooking(@RequestBody Booking booking) {

        booking.setBookingDate(LocalDate.now());

        return repository.save(booking);
    }

    @GetMapping
    public List<Booking> getAllBookings() {
        return repository.findAll();
    }
}