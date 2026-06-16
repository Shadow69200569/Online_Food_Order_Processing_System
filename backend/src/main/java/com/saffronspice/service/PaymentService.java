package com.saffronspice.service;

import com.saffronspice.dto.PaymentProcessRequest;
import com.saffronspice.dto.PaymentResponse;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.model.Payment;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.repository.PaymentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PaymentService {

    private static final Logger logger = LoggerFactory.getLogger(PaymentService.class);

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private OrderRepository orderRepository;

    private double successRate = 1.00; // Configurable mock success rate: 100%

    @Transactional
    public PaymentResponse processPayment(PaymentProcessRequest request) {
        String numericOrderId = request.getOrderId().replace("ORD-", "");
        logger.info("[PaymentService] Order #{} - PAYMENT PROCESSING", numericOrderId);

        // Fetch corresponding order to validate and update
        Order order = orderRepository.findById(request.getOrderId())
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + request.getOrderId()));

        // Mock outcome based on configured success rate
        boolean isSuccess = Math.random() < successRate;
        String status = isSuccess ? "SUCCESS" : "FAILED";
        
        // Generate transaction reference
        String transactionRef = "TXN-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Payment payment = new Payment(
                request.getOrderId(),
                request.getAmount(),
                status,
                transactionRef,
                request.getPaymentMethod()
        );

        Payment saved = paymentRepository.save(payment);

        // Update corresponding Order's payment state and status
        if (isSuccess) {
            order.setStatus(OrderStatus.PAYMENT_SUCCESS);
            order.setTransactionId(transactionRef);
            orderRepository.save(order);
            logger.info("[PaymentService] Order #{} - PAYMENT SUCCESS", numericOrderId);
        } else {
            order.setStatus(OrderStatus.PAYMENT_FAILED);
            orderRepository.save(order);
            logger.warn("[PaymentService] Order #{} - PAYMENT FAILED", numericOrderId);
        }

        return mapToResponse(saved);
    }

    public List<PaymentResponse> getPaymentsByOrderId(String orderId) {
        return paymentRepository.findByOrderId(orderId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public Optional<PaymentResponse> getPaymentByTransactionReference(String transactionReference) {
        return paymentRepository.findByTransactionReference(transactionReference)
                .map(this::mapToResponse);
    }

    /**
     * Confirms a UPI payment for the given order.
     * Called by the frontend after the QR code countdown completes.
     * Creates a successful payment record and updates the order status.
     */
    @Transactional
    public PaymentResponse confirmUpiPayment(String orderId) {
        String numericOrderId = orderId.replace("ORD-", "");
        logger.info("[PaymentService] Order #{} - UPI PAYMENT CONFIRMATION", numericOrderId);

        // Check if a successful payment already exists
        List<Payment> existingPayments = paymentRepository.findByOrderId(orderId);
        Optional<Payment> existingSuccess = existingPayments.stream()
                .filter(p -> "SUCCESS".equals(p.getPaymentStatus()))
                .findFirst();
        if (existingSuccess.isPresent()) {
            logger.info("[PaymentService] Order #{} - UPI payment already confirmed", numericOrderId);
            return mapToResponse(existingSuccess.get());
        }

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + orderId));

        boolean isFailureTester = order.getItems().stream()
                .anyMatch(item -> item.getFoodItemName().contains("Payment Failure Tester"));
        if (isFailureTester) {
            logger.warn("[PaymentService] Order #{} - SIMULATED UPI PAYMENT FAILURE", numericOrderId);
            throw new RuntimeException("Simulated payment failure");
        }

        String transactionRef = "UPI-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Payment payment = new Payment(
                orderId,
                order.getTotalAmount(),
                "SUCCESS",
                transactionRef,
                "UPI"
        );

        Payment saved = paymentRepository.save(payment);

        order.setStatus(OrderStatus.PAYMENT_SUCCESS);
        order.setTransactionId(transactionRef);
        orderRepository.save(order);

        logger.info("[PaymentService] Order #{} - UPI PAYMENT SUCCESS, TXN: {}", numericOrderId, transactionRef);
        return mapToResponse(saved);
    }

    /**
     * Checks if a successful payment already exists for the given order.
     * Used by PaymentDelegate to avoid re-processing payments.
     */
    public Optional<PaymentResponse> findSuccessfulPayment(String orderId) {
        return paymentRepository.findByOrderId(orderId).stream()
                .filter(p -> "SUCCESS".equals(p.getPaymentStatus()))
                .findFirst()
                .map(this::mapToResponse);
    }

    public void setSuccessRate(double successRate) {
        this.successRate = successRate;
    }

    private PaymentResponse mapToResponse(Payment payment) {
        return new PaymentResponse(
                payment.getPaymentId(),
                payment.getOrderId(),
                payment.getAmount(),
                payment.getPaymentStatus(),
                payment.getTransactionReference(),
                payment.getPaymentMethod(),
                payment.getCreatedAt()
        );
    }
}
