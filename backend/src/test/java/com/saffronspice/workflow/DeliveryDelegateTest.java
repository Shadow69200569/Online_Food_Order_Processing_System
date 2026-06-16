package com.saffronspice.workflow;

import com.saffronspice.dto.DeliveryResponse;
import com.saffronspice.service.DeliveryService;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("DeliveryDelegate Unit Tests")
class DeliveryDelegateTest {

    @Mock
    private DeliveryService deliveryService;

    @Mock
    private DelegateExecution execution;

    @InjectMocks
    private DeliveryDelegate deliveryDelegate;

    @BeforeEach
    void setUp() {
        when(execution.getVariable("orderId")).thenReturn("ORD-3001");
        when(execution.getVariable("customerName")).thenReturn("Alice Brown");
    }

    @Test
    @DisplayName("Should create delivery and set deliveryStatus=DRIVER_ASSIGNED")
    void shouldCreateDeliveryAndSetStatus() throws Exception {
        DeliveryResponse deliveryResponse = new DeliveryResponse(
                1L, "ORD-3001", "DR-01", "Marcus Vance", "DRIVER_ASSIGNED",
                LocalDateTime.now().plusMinutes(25), null,
                LocalDateTime.now(), LocalDateTime.now()
        );
        when(deliveryService.createDelivery("ORD-3001")).thenReturn(deliveryResponse);

        deliveryDelegate.execute(execution);

        verify(deliveryService).createDelivery("ORD-3001");
        verify(execution).setVariable("deliveryStatus", "DRIVER_ASSIGNED");
        verify(execution).setVariable("orderStatus", "OUT_FOR_DELIVERY");
    }

    @Test
    @DisplayName("Should invoke DeliveryService with correct orderId")
    void shouldInvokeServiceWithCorrectOrderId() throws Exception {
        DeliveryResponse deliveryResponse = new DeliveryResponse(
                2L, "ORD-3001", "DR-01", "Marcus Vance", "DRIVER_ASSIGNED",
                LocalDateTime.now().plusMinutes(25), null,
                LocalDateTime.now(), LocalDateTime.now()
        );
        when(deliveryService.createDelivery("ORD-3001")).thenReturn(deliveryResponse);

        deliveryDelegate.execute(execution);

        verify(deliveryService, times(1)).createDelivery("ORD-3001");
    }
}
