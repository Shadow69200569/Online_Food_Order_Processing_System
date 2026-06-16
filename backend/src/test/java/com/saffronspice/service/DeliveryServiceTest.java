package com.saffronspice.service;

import com.saffronspice.dto.DeliveryResponse;
import com.saffronspice.dto.DeliveryUpdateRequest;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderPriority;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.model.Delivery;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.repository.DeliveryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class DeliveryServiceTest {

    @Mock
    private DeliveryRepository deliveryRepository;

    @Mock
    private OrderRepository orderRepository;

    @InjectMocks
    private DeliveryService deliveryService;

    private Order order;
    private Delivery delivery;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);

        order = new Order();
        order.setId("ORD-8877");
        order.setCustomerName("Fast Rider");
        order.setStatus(OrderStatus.FOOD_READY);
        order.setTotalAmount(35.00);
        order.setPriority(OrderPriority.NORMAL);

        delivery = new Delivery("ORD-8877", "DR-01", "Marcus Vance", "DRIVER_ASSIGNED", LocalDateTime.now().plusMinutes(25));
        delivery.setDeliveryId(501L);
    }

    @Test
    public void testCreateDelivery() {
        when(deliveryRepository.findByOrderId("ORD-8877")).thenReturn(new ArrayList<>());
        when(deliveryRepository.save(any(Delivery.class))).thenAnswer(inv -> {
            Delivery d = inv.getArgument(0);
            d.setDeliveryId(501L);
            return d;
        });

        DeliveryResponse response = deliveryService.createDelivery("ORD-8877");

        assertNotNull(response);
        assertEquals(501L, response.getDeliveryId());
        assertEquals("DRIVER_ASSIGNED", response.getDeliveryStatus());
        verify(deliveryRepository, times(1)).save(any(Delivery.class));
    }

    @Test
    public void testUpdateDeliveryStatusToTransit() {
        when(deliveryRepository.findById(501L)).thenReturn(Optional.of(delivery));
        when(deliveryRepository.save(any(Delivery.class))).thenAnswer(inv -> inv.getArgument(0));
        when(orderRepository.findById("ORD-8877")).thenReturn(Optional.of(order));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        DeliveryUpdateRequest request = new DeliveryUpdateRequest("OUT_FOR_DELIVERY", "DR-01", "Marcus Vance");
        DeliveryResponse response = deliveryService.updateDeliveryStatus(501L, request);

        assertNotNull(response);
        assertEquals("OUT_FOR_DELIVERY", response.getDeliveryStatus());
        assertEquals(OrderStatus.OUT_FOR_DELIVERY, order.getStatus());

        verify(orderRepository, times(1)).save(order);
        verify(deliveryRepository, times(1)).save(delivery);
    }

    @Test
    public void testUpdateDeliveryStatusToDelivered() {
        when(deliveryRepository.findById(501L)).thenReturn(Optional.of(delivery));
        when(deliveryRepository.save(any(Delivery.class))).thenAnswer(inv -> inv.getArgument(0));
        when(orderRepository.findById("ORD-8877")).thenReturn(Optional.of(order));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        DeliveryUpdateRequest request = new DeliveryUpdateRequest("DELIVERED", "DR-01", "Marcus Vance");
        DeliveryResponse response = deliveryService.updateDeliveryStatus(501L, request);

        assertNotNull(response);
        assertEquals("DELIVERED", response.getDeliveryStatus());
        assertEquals(OrderStatus.DELIVERED, order.getStatus());

        verify(orderRepository, times(1)).save(order);
        verify(deliveryRepository, times(1)).save(delivery);
    }
}
