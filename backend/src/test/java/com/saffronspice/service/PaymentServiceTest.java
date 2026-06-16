package com.saffronspice.service;

import com.saffronspice.dto.PaymentProcessRequest;
import com.saffronspice.dto.PaymentResponse;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderPriority;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.model.Payment;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.repository.PaymentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;

    @Mock
    private OrderRepository orderRepository;

    @InjectMocks
    private PaymentService paymentService;

    private Order order;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
        order = new Order();
        order.setId("ORD-5544");
        order.setCustomerName("Test Customer");
        order.setStatus(OrderStatus.PLACED);
        order.setTotalAmount(45.00);
        order.setPriority(OrderPriority.NORMAL);
        order.setPaymentMethod("UPI");
    }

    @Test
    public void testProcessPaymentSuccess() {
        // Configure service to always succeed
        paymentService.setSuccessRate(1.0);

        when(orderRepository.findById("ORD-5544")).thenReturn(Optional.of(order));
        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> {
            Payment p = invocation.getArgument(0);
            p.setPaymentId(101L);
            return p;
        });

        PaymentProcessRequest request = new PaymentProcessRequest("ORD-5544", 45.00, "UPI");
        PaymentResponse response = paymentService.processPayment(request);

        assertNotNull(response);
        assertEquals(101L, response.getPaymentId());
        assertEquals("SUCCESS", response.getStatus());
        assertEquals(45.00, response.getAmount());
        assertEquals(OrderStatus.PAYMENT_SUCCESS, order.getStatus());
        
        verify(orderRepository, times(1)).save(order);
        verify(paymentRepository, times(1)).save(any(Payment.class));
    }

    @Test
    public void testProcessPaymentFailure() {
        // Configure service to always fail
        paymentService.setSuccessRate(0.0);

        when(orderRepository.findById("ORD-5544")).thenReturn(Optional.of(order));
        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> {
            Payment p = invocation.getArgument(0);
            p.setPaymentId(102L);
            return p;
        });

        PaymentProcessRequest request = new PaymentProcessRequest("ORD-5544", 45.00, "UPI");
        PaymentResponse response = paymentService.processPayment(request);

        assertNotNull(response);
        assertEquals(102L, response.getPaymentId());
        assertEquals("FAILED", response.getStatus());
        assertEquals(OrderStatus.PAYMENT_FAILED, order.getStatus());

        verify(orderRepository, times(1)).save(order);
        verify(paymentRepository, times(1)).save(any(Payment.class));
    }
}
