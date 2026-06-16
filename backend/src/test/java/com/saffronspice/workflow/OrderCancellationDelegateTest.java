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
@DisplayName("OrderCancellationDelegate Unit Tests")
class OrderCancellationDelegateTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private DelegateExecution execution;

    @InjectMocks
    private OrderCancellationDelegate delegate;

    @BeforeEach
    void setUp() {
        when(execution.getVariable("orderId")).thenReturn("ORD-5001");
        when(execution.getVariable("customerName")).thenReturn("Carol Davis");
        when(execution.getVariable("paymentStatus")).thenReturn("FAILED");
    }

    @Test
    @DisplayName("Should cancel order and set workflowStatus=FAILED when payment fails")
    void shouldCancelOrderOnPaymentFailure() throws Exception {
        Order order = new Order();
        order.setId("ORD-5001");
        order.setStatus(OrderStatus.PAYMENT_FAILED);
        when(orderRepository.findById("ORD-5001")).thenReturn(Optional.of(order));

        delegate.execute(execution);

        verify(orderRepository).save(order);
        verify(execution).setVariable("orderStatus", "CANCELLED");
        verify(execution).setVariable("workflowStatus", "FAILED");
        assert order.getStatus() == OrderStatus.CANCELLED;
    }

    @Test
    @DisplayName("Should handle missing order gracefully during cancellation")
    void shouldHandleMissingOrderGracefully() throws Exception {
        when(orderRepository.findById("ORD-5001")).thenReturn(Optional.empty());

        delegate.execute(execution);

        verify(orderRepository, never()).save(any());
        verify(execution).setVariable("orderStatus", "CANCELLED");
        verify(execution).setVariable("workflowStatus", "FAILED");
    }
}
