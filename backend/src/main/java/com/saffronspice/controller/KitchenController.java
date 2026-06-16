package com.saffronspice.controller;

import com.saffronspice.dto.KitchenTicketResponse;
import com.saffronspice.dto.KitchenTicketUpdateRequest;
import com.saffronspice.service.KitchenService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/kitchen")
public class KitchenController {

    @Autowired
    private KitchenService kitchenService;

    @PostMapping("/tickets")
    public ResponseEntity<KitchenTicketResponse> createTicket(@RequestBody Map<String, String> payload) {
        String orderId = payload.get("orderId");
        if (orderId == null || orderId.trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        KitchenTicketResponse response = kitchenService.createTicket(orderId);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/tickets/{id}/status")
    public ResponseEntity<KitchenTicketResponse> updateTicketStatus(
            @PathVariable Long id,
            @Valid @RequestBody KitchenTicketUpdateRequest request) {
        try {
            KitchenTicketResponse response = kitchenService.updateTicketStatus(id, request);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/tickets")
    public ResponseEntity<List<KitchenTicketResponse>> getActiveTickets() {
        List<KitchenTicketResponse> active = kitchenService.getActiveTickets();
        return ResponseEntity.ok(active);
    }

    // Alias mapping for frontend compatibility
    @GetMapping("/orders")
    public ResponseEntity<List<KitchenTicketResponse>> getKitchenOrders() {
        return getActiveTickets();
    }

    // Alias mapping for frontend status updates
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<KitchenTicketResponse> updateKitchenOrderStatus(
            @PathVariable Long id,
            @Valid @RequestBody KitchenTicketUpdateRequest request) {
        return updateTicketStatus(id, request);
    }

    @GetMapping("/stations")
    public ResponseEntity<List<Map<String, Object>>> getStations() {
        List<Map<String, Object>> stations = new ArrayList<>();
        return ResponseEntity.ok(stations);
    }
}
