package com.example.Project2.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Project2.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
}