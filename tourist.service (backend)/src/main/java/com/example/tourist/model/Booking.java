package com.example.tourist.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "bookings")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String destinationName;

    private String location;
    private String userEmail;
    private LocalDate bookingDate;

    public Booking() {}

    public Long getId() {
        return id;
    }

    public String getDestinationName() {
        return destinationName;
    }

    public String getLocation() {
        return location;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public LocalDate getBookingDate() {
        return bookingDate;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setDestinationName(String destinationName) {
        this.destinationName = destinationName;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public void setBookingDate(LocalDate bookingDate) {
        this.bookingDate = bookingDate;
    }
}