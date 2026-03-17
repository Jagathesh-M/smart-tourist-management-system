package com.example.tourist.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.tourist.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    User findByEmail(String email);

}