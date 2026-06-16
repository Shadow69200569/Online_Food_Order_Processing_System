package com.saffronspice.service;

import com.saffronspice.dto.KitchenTicketResponse;
import com.saffronspice.dto.KitchenTicketUpdateRequest;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderPriority;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.model.KitchenTicket;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.repository.KitchenTicketRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.ArrayList;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class KitchenServiceTest {

    @Mock
    private KitchenTicketRepository kitchenTicketRepository;

    @Mock
    private OrderRepository orderRepository;

    @InjectMocks
    private KitchenService kitchenService;

    private Order order;
    private KitchenTicket ticket;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);

        order = new Order();
        order.setId("ORD-9911");
        order.setCustomerName("Master Chef");
        order.setStatus(OrderStatus.PAYMENT_SUCCESS);
        order.setTotalAmount(50.00);
        order.setPriority(OrderPriority.NORMAL);

        ticket = new KitchenTicket("ORD-9911", "ST-01", "Unassigned", "RECEIVED", 15);
        ticket.setTicketId(401L);
    }

    @Test
    public void testCreateTicket() {
        when(kitchenTicketRepository.findByOrderId("ORD-9911")).thenReturn(new ArrayList<>());
        when(kitchenTicketRepository.save(any(KitchenTicket.class))).thenAnswer(inv -> {
            KitchenTicket t = inv.getArgument(0);
            t.setTicketId(401L);
            return t;
        });

        KitchenTicketResponse response = kitchenService.createTicket("ORD-9911");

        assertNotNull(response);
        assertEquals(401L, response.getTicketId());
        assertEquals("RECEIVED", response.getStatus());
        verify(kitchenTicketRepository, times(1)).save(any(KitchenTicket.class));
    }

    @Test
    public void testUpdateTicketStatusToPreparing() {
        when(kitchenTicketRepository.findById(401L)).thenReturn(Optional.of(ticket));
        when(kitchenTicketRepository.save(any(KitchenTicket.class))).thenAnswer(inv -> inv.getArgument(0));
        when(orderRepository.findById("ORD-9911")).thenReturn(Optional.of(order));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        KitchenTicketUpdateRequest request = new KitchenTicketUpdateRequest("PREPARING", "Chef Ramsey", 20);
        KitchenTicketResponse response = kitchenService.updateTicketStatus(401L, request);

        assertNotNull(response);
        assertEquals("PREPARING", response.getStatus());
        assertEquals("Chef Ramsey", response.getAssignedChef());
        assertEquals(20, response.getPreparationTime());
        assertEquals(OrderStatus.KITCHEN_PREPARATION, order.getStatus());

        verify(orderRepository, times(1)).save(order);
        verify(kitchenTicketRepository, times(1)).save(ticket);
    }

    @Test
    public void testUpdateTicketStatusToReady() {
        when(kitchenTicketRepository.findById(401L)).thenReturn(Optional.of(ticket));
        when(kitchenTicketRepository.save(any(KitchenTicket.class))).thenAnswer(inv -> inv.getArgument(0));
        when(orderRepository.findById("ORD-9911")).thenReturn(Optional.of(order));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        KitchenTicketUpdateRequest request = new KitchenTicketUpdateRequest("READY", "Chef Ramsey", 15);
        KitchenTicketResponse response = kitchenService.updateTicketStatus(401L, request);

        assertNotNull(response);
        assertEquals("READY", response.getStatus());
        assertEquals(OrderStatus.FOOD_READY, order.getStatus());

        verify(orderRepository, times(1)).save(order);
        verify(kitchenTicketRepository, times(1)).save(ticket);
    }
}
