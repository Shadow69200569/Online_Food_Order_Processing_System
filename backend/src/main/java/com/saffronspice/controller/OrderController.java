package com.saffronspice.controller;

import com.saffronspice.dto.CreateOrderRequest;
import com.saffronspice.dto.OrderResponse;
import com.saffronspice.dto.DashboardStatsDTO;
import com.saffronspice.dto.StatusUpdateRequest;
import com.saffronspice.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping
    public List<OrderResponse> getAllOrders() {
        return orderService.getAllOrders();
    }

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(@Valid @RequestBody CreateOrderRequest request) {
        OrderResponse created = orderService.createOrder(request);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/{id}")
    public ResponseEntity<OrderResponse> getOrderById(@PathVariable String id) {
        return orderService.getOrderById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<OrderResponse> updateStatus(
            @PathVariable String id, 
            @Valid @RequestBody StatusUpdateRequest request) {
        try {
            OrderResponse updated = orderService.updateStatus(id, request.getStatus());
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<OrderResponse> cancelOrder(@PathVariable String id) {
        try {
            OrderResponse updated = orderService.updateStatus(id, "CANCELLED");
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsDTO> getStats() {
        DashboardStatsDTO stats = orderService.getStats();
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/lifecycle")
    public ResponseEntity<Map<String, Object>> getLifecycleStats() {
        return ResponseEntity.ok(orderService.getLifecycleStats());
    }
}
