package com.saffronspice.workflow;

import com.saffronspice.model.Order;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.repository.OrderRepository;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("OrderCompletionDelegate Unit Tests")
class OrderCompletionDelegateTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private DelegateExecution execution;

    @InjectMocks
    private OrderCompletionDelegate delegate;

    @BeforeEach
    void setUp() {
        when(execution.getVariable("orderId")).thenReturn("ORD-4001");
        when(execution.getVariable("customerName")).thenReturn("Bob Wilson");
        when(execution.getVariable("paymentStatus")).thenReturn("SUCCESS");
        when(execution.getVariable("transactionReference")).thenReturn("TXN-COMP0001");
    }

    @Test
    @DisplayName("Should mark order as DELIVERED and set workflowStatus=COMPLETED")
    void shouldCompleteOrderSuccessfully() throws Exception {
        Order order = new Order();
        order.setId("ORD-4001");
        order.setStatus(OrderStatus.OUT_FOR_DELIVERY);
        when(orderRepository.findById("ORD-4001")).thenReturn(Optional.of(order));

        delegate.execute(execution);

        verify(orderRepository).save(order);
        verify(execution).setVariable("orderStatus", "DELIVERED");
        verify(execution).setVariable("workflowStatus", "COMPLETED");
        assert order.getStatus() == OrderStatus.DELIVERED;
    }

    @Test
    @DisplayName("Should handle missing order gracefully")
    void shouldHandleMissingOrderGracefully() throws Exception {
        when(orderRepository.findById("ORD-4001")).thenReturn(Optional.empty());

        delegate.execute(execution);

        verify(orderRepository, never()).save(any());
        verify(execution).setVariable("orderStatus", "DELIVERED");
        verify(execution).setVariable("workflowStatus", "COMPLETED");
    }
}
