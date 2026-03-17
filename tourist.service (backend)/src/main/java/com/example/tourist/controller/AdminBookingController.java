package com.example.tourist.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.tourist.model.Booking;
import com.example.tourist.repository.BookingRepository;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminBookingController {

    @Autowired
    private BookingRepository bookingRepository;

    // ✅ Get All Bookings
    @GetMapping("/bookings")
    public List<Booking> getAllBookings(){
        return bookingRepository.findAll();
    }

    // ✅ Delete Booking (Admin Control)
    @DeleteMapping("/booking/{id}")
    public String deleteBooking(@PathVariable Long id){
        bookingRepository.deleteById(id);
        return "Booking Deleted";
    }
}