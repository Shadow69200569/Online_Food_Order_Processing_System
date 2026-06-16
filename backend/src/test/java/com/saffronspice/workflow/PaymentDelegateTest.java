package com.saffronspice.workflow;

import com.saffronspice.dto.PaymentProcessRequest;
import com.saffronspice.dto.PaymentResponse;
import com.saffronspice.service.PaymentService;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("PaymentDelegate Unit Tests")
class PaymentDelegateTest {

    @Mock
    private PaymentService paymentService;

    @Mock
    private DelegateExecution execution;

    @InjectMocks
    private PaymentDelegate paymentDelegate;

    @BeforeEach
    void setUp() {
        when(execution.getVariable("orderId")).thenReturn("ORD-1001");
        when(execution.getVariable("customerName")).thenReturn("John Doe");
        when(execution.getVariable("totalAmount")).thenReturn(150.00);
    }

    @Test
    @DisplayName("Should set paymentStatus=SUCCESS when payment succeeds")
    void shouldSetSuccessStatusWhenPaymentSucceeds() throws Exception {
        PaymentResponse successResponse = new PaymentResponse(
                1L, "ORD-1001", 150.00, "SUCCESS", "TXN-ABC12345", "UPI", LocalDateTime.now()
        );
        when(paymentService.processPayment(any(PaymentProcessRequest.class))).thenReturn(successResponse);

        paymentDelegate.execute(execution);

        verify(execution).setVariable("paymentStatus", "SUCCESS");
        verify(execution).setVariable("transactionReference", "TXN-ABC12345");
        verify(execution).setVariable("orderStatus", "PAYMENT_SUCCESS");
    }

    @Test
    @DisplayName("Should set paymentStatus=FAILED when payment fails")
    void shouldSetFailedStatusWhenPaymentFails() throws Exception {
        PaymentResponse failedResponse = new PaymentResponse(
                2L, "ORD-1001", 150.00, "FAILED", "TXN-FAIL0001", "UPI", LocalDateTime.now()
        );
        when(paymentService.processPayment(any(PaymentProcessRequest.class))).thenReturn(failedResponse);

        paymentDelegate.execute(execution);

        verify(execution).setVariable("paymentStatus", "FAILED");
        verify(execution).setVariable("orderStatus", "PAYMENT_FAILED");
    }

    @Test
    @DisplayName("Should use default amount when totalAmount is null")
    void shouldUseDefaultAmountWhenNull() throws Exception {
        when(execution.getVariable("totalAmount")).thenReturn(null);
        PaymentResponse response = new PaymentResponse(
                3L, "ORD-1001", 25.00, "SUCCESS", "TXN-DEFAULT", "UPI", LocalDateTime.now()
        );
        when(paymentService.processPayment(any(PaymentProcessRequest.class))).thenReturn(response);

        paymentDelegate.execute(execution);

        ArgumentCaptor<PaymentProcessRequest> captor = ArgumentCaptor.forClass(PaymentProcessRequest.class);
        verify(paymentService).processPayment(captor.capture());
        assertEquals(25.00, captor.getValue().getAmount());
    }

    @Test
    @DisplayName("Should invoke PaymentService with correct PaymentProcessRequest")
    void shouldInvokePaymentServiceWithCorrectRequest() throws Exception {
        PaymentResponse response = new PaymentResponse(
                4L, "ORD-1001", 150.00, "SUCCESS", "TXN-REQ01", "UPI", LocalDateTime.now()
        );
        when(paymentService.processPayment(any(PaymentProcessRequest.class))).thenReturn(response);

        paymentDelegate.execute(execution);

        ArgumentCaptor<PaymentProcessRequest> captor = ArgumentCaptor.forClass(PaymentProcessRequest.class);
        verify(paymentService).processPayment(captor.capture());
        assertEquals("ORD-1001", captor.getValue().getOrderId());
        assertEquals(150.00, captor.getValue().getAmount());
        assertEquals("UPI", captor.getValue().getPaymentMethod());
    }
}
