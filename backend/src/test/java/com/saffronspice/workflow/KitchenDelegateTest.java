package com.saffronspice.workflow;

import com.saffronspice.dto.KitchenTicketResponse;
import com.saffronspice.service.KitchenService;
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
@DisplayName("KitchenDelegate Unit Tests")
class KitchenDelegateTest {

    @Mock
    private KitchenService kitchenService;

    @Mock
    private DelegateExecution execution;

    @InjectMocks
    private KitchenDelegate kitchenDelegate;

    @BeforeEach
    void setUp() {
        when(execution.getVariable("orderId")).thenReturn("ORD-2001");
        when(execution.getVariable("customerName")).thenReturn("Jane Smith");
    }

    @Test
    @DisplayName("Should create kitchen ticket and set kitchenStatus=RECEIVED")
    void shouldCreateTicketAndSetStatus() throws Exception {
        KitchenTicketResponse ticketResponse = new KitchenTicketResponse(
                1L, "ORD-2001", "ST-01", "Unassigned", "RECEIVED", 15,
                LocalDateTime.now(), LocalDateTime.now()
        );
        when(kitchenService.createTicket("ORD-2001")).thenReturn(ticketResponse);

        kitchenDelegate.execute(execution);

        verify(kitchenService).createTicket("ORD-2001");
        verify(execution).setVariable("kitchenStatus", "RECEIVED");
        verify(execution).setVariable("orderStatus", "KITCHEN_PREPARATION");
    }

    @Test
    @DisplayName("Should invoke KitchenService with correct orderId")
    void shouldInvokeServiceWithCorrectOrderId() throws Exception {
        KitchenTicketResponse ticketResponse = new KitchenTicketResponse(
                2L, "ORD-2001", "ST-01", "Unassigned", "RECEIVED", 15,
                LocalDateTime.now(), LocalDateTime.now()
        );
        when(kitchenService.createTicket("ORD-2001")).thenReturn(ticketResponse);

        kitchenDelegate.execute(execution);

        verify(kitchenService, times(1)).createTicket("ORD-2001");
    }
}
