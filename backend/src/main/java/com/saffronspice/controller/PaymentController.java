package com.saffronspice.controller;

import com.saffronspice.dto.PaymentProcessRequest;
import com.saffronspice.dto.PaymentResponse;
import com.saffronspice.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping
    public ResponseEntity<PaymentResponse> processPayment(@Valid @RequestBody PaymentProcessRequest request) {
        PaymentResponse response = paymentService.processPayment(request);
        if ("SUCCESS".equals(response.getStatus())) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<List<PaymentResponse>> getPaymentsByOrderId(@PathVariable String orderId) {
        List<PaymentResponse> payments = paymentService.getPaymentsByOrderId(orderId);
        return ResponseEntity.ok(payments);
    }

    /**
     * POST /api/payments/confirm/{orderId}
     * Called by the frontend after the UPI QR code countdown completes.
     * Confirms the payment and advances the order to PAYMENT_SUCCESS.
     */
    @PostMapping("/confirm/{orderId}")
    public ResponseEntity<PaymentResponse> confirmUpiPayment(@PathVariable String orderId) {
        try {
            PaymentResponse response = paymentService.confirmUpiPayment(orderId);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
