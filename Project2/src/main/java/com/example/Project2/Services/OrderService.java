package com.example.Project2.Services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Project2.entity.Order;
import com.example.Project2.repository.OrderRepository;

@Service
public class OrderService {

    @Autowired
    private OrderRepository repository;

    // Add Order
    public Order saveOrder(Order order) {
        return repository.save(order);
    }

    // Get All Orders
    public List<Order> getAllOrders() {
        return repository.findAll();
    }

    // Get Single Order
    public Order getOrderById(Long id) {
        return repository.findById(id).orElse(null);
    }

    // Update Order
    public Order updateOrder(Long id, Order newOrder) {
        Order existing = repository.findById(id).orElse(null);
        if (existing != null) {
            existing.setCustomerName(newOrder.getCustomerName());
            existing.setFoodItem(newOrder.getFoodItem());
            existing.setQuantity(newOrder.getQuantity());
            existing.setStatus(newOrder.getStatus());
            return repository.save(existing);
        }
        return null;
    }

    // Delete Order
    public String deleteOrder(Long id) {
        repository.deleteById(id);
        return "Order deleted successfully";
    }
}