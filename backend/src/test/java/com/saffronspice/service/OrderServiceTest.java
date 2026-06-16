package com.saffronspice.service;

import com.saffronspice.dto.CreateOrderRequest;
import com.saffronspice.dto.OrderItemRequest;
import com.saffronspice.dto.OrderResponse;
import com.saffronspice.dto.OrderCreatedEvent;
import com.saffronspice.messaging.OrderEventPublisher;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderPriority;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.repository.OrderRepository;
import org.camunda.bpm.engine.RuntimeService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Arrays;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

public class OrderServiceTest {

    @Mock
    private OrderRepository orderRepository;

    @Mock
    private OrderEventPublisher eventPublisher;

    @Mock
    private RuntimeService runtimeService;

    @InjectMocks
    private OrderService orderService;

    @BeforeEach
    public void setup() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    public void testCreateOrderCalculations() {
        CreateOrderRequest request = new CreateOrderRequest();
        request.setCustomerName("Jonathan Sterling");
        request.setPriority("EXPRESS");
        request.setPaymentMethod("UPI");

        OrderItemRequest item = new OrderItemRequest();
        item.setFoodItemName("Butter Chicken");
        item.setQuantity(2);
        item.setUnitPrice(15.00);
        request.setItems(Arrays.asList(item));

        when(orderRepository.save(any(Order.class))).thenAnswer(invocation -> {
            Order o = invocation.getArgument(0);
            return o;
        });

        OrderResponse response = orderService.createOrder(request);

        assertNotNull(response);
        assertEquals("Jonathan Sterling", response.getCustomerName());
        assertEquals("EXPRESS", response.getPriority());
        assertEquals("PLACED", response.getStatus());
        assertEquals(30.00, response.getSubtotal());
        assertEquals(1.50, response.getTax()); // 5% of 30
        assertEquals(5.00, response.getDeliveryFee());
        assertEquals(36.50, response.getTotalAmount());

        verify(eventPublisher, times(1)).publishOrderCreated(any(OrderCreatedEvent.class));
    }

    @Test
    public void testUpdateStatus() {
        Order order = new Order();
        order.setId("ORD-1234");
        order.setCustomerName("Sarah Jenkins");
        order.setPriority(OrderPriority.NORMAL);
        order.setStatus(OrderStatus.PLACED);
        order.setSubtotal(15.00);
        order.setTax(0.75);
        order.setDeliveryFee(5.00);
        order.setTotalAmount(20.75);
        order.setPaymentMethod("UPI");

        when(orderRepository.findById("ORD-1234")).thenReturn(Optional.of(order));
        when(orderRepository.save(any(Order.class))).thenAnswer(inv -> inv.getArgument(0));

        OrderResponse response = orderService.updateStatus("ORD-1234", "KITCHEN_PREPARATION");

        assertEquals("KITCHEN_PREPARATION", response.getStatus());
        verify(eventPublisher, times(1)).publishStatusChanged("ORD-1234", "PLACED", "KITCHEN_PREPARATION");
    }
}
