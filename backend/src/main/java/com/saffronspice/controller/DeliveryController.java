package com.saffronspice.controller;

import com.saffronspice.dto.DeliveryResponse;
import com.saffronspice.dto.DeliveryUpdateRequest;
import com.saffronspice.service.DeliveryService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/delivery")
public class DeliveryController {

    @Autowired
    private DeliveryService deliveryService;

    @PostMapping
    public ResponseEntity<DeliveryResponse> createDelivery(@RequestBody Map<String, String> payload) {
        String orderId = payload.get("orderId");
        if (orderId == null || orderId.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        DeliveryResponse response = deliveryService.createDelivery(orderId);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<DeliveryResponse> updateDeliveryStatus(
            @PathVariable Long id,
            @Valid @RequestBody DeliveryUpdateRequest request) {
        try {
            DeliveryResponse response = deliveryService.updateDeliveryStatus(id, request);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/active")
    public ResponseEntity<List<DeliveryResponse>> getActiveDeliveries() {
        List<DeliveryResponse> active = deliveryService.getActiveDeliveries();
        return ResponseEntity.ok(active);
    }

    // Alias mapping for frontend compatibility
    @GetMapping("/orders")
    public ResponseEntity<List<DeliveryResponse>> getDeliveryOrders() {
        return getActiveDeliveries();
    }

    // Driver assignment endpoint for frontend
    @PutMapping("/orders/{orderId}/assign")
    public ResponseEntity<DeliveryResponse> assignDriver(
            @PathVariable String orderId,
            @RequestBody Map<String, String> payload) {
        String driverId = payload.get("driverId");
        if (driverId == null || driverId.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        
        String driverName = "Dynamic Driver";

        DeliveryResponse response = deliveryService.assignDriver(orderId, driverId, driverName);
        return ResponseEntity.ok(response);
    }

    // Drivers listing endpoint for frontend
    @GetMapping("/drivers")
    public ResponseEntity<List<Map<String, Object>>> getDrivers() {
        List<Map<String, Object>> drivers = new ArrayList<>();
        return ResponseEntity.ok(drivers);
    }
}
