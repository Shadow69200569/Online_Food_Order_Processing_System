package com.saffronspice.service;

import com.saffronspice.dto.CreateOrderRequest;
import com.saffronspice.dto.OrderResponse;
import com.saffronspice.dto.OrderItemResponse;
import com.saffronspice.dto.DashboardStatsDTO;
import com.saffronspice.dto.OrderCreatedEvent;
import com.saffronspice.messaging.OrderEventPublisher;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderItem;
import com.saffronspice.model.OrderPriority;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.repository.OrderRepository;
import org.camunda.bpm.engine.RuntimeService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private static final Logger logger = LoggerFactory.getLogger(OrderService.class);

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderEventPublisher eventPublisher;

    @Autowired
    private RuntimeService runtimeService;

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public Optional<OrderResponse> getOrderById(String id) {
        return orderRepository.findById(id).map(this::mapToResponse);
    }

    @Transactional
    public OrderResponse createOrder(CreateOrderRequest request) {
        Order order = new Order();
        String numericId = String.valueOf(1000 + (int) (Math.random() * 9000));
        String orderId = "ORD-" + numericId;
        
        order.setId(orderId);
        order.setCustomerName(request.getCustomerName());
        order.setPhoneNumber(request.getPhoneNumber());
        order.setDeliveryAddress(request.getDeliveryAddress());
        order.setSpecialInstructions(request.getSpecialInstructions());
        order.setPriority(OrderPriority.valueOf(request.getPriority()));
        order.setStatus(OrderStatus.PLACED);
        
        double subtotal = request.getItems().stream()
                .mapToDouble(i -> i.getQuantity() * i.getUnitPrice())
                .sum();
        
        double tax = subtotal * 0.05; // 5% GST tax
        double deliveryFee = subtotal > 0 ? 5.00 : 0.00;
        double total = subtotal + tax + deliveryFee;

        order.setSubtotal(subtotal);
        order.setTax(tax);
        order.setDeliveryFee(deliveryFee);
        order.setTotalAmount(total);
        order.setPaymentMethod(request.getPaymentMethod());

        if (request.getItems() != null) {
            List<OrderItem> items = request.getItems().stream()
                    .map(itemReq -> new OrderItem(order, itemReq.getFoodItemName(), itemReq.getQuantity(), itemReq.getUnitPrice()))
                    .collect(Collectors.toList());
            order.setItems(items);
        }

        Order savedOrder = orderRepository.save(order);
        logger.info("[OrderService] Order #{} - CREATED", numericId);

        // Publish OrderCreatedEvent to ActiveMQ
        String itemSummary = "";
        if (order.getItems() != null) {
            itemSummary = order.getItems().stream()
                    .map(i -> i.getFoodItemName() + " x" + i.getQuantity())
                    .collect(Collectors.joining(", "));
        }
        
        OrderCreatedEvent event = new OrderCreatedEvent(
                orderId,
                order.getCustomerName(),
                itemSummary,
                order.getTotalAmount(),
                order.getStatus().name(),
                order.getCreatedAt()
        );
        
        if (org.springframework.transaction.support.TransactionSynchronizationManager.isActualTransactionActive()) {
            org.springframework.transaction.support.TransactionSynchronizationManager.registerSynchronization(
                new org.springframework.transaction.support.TransactionSynchronization() {
                    @Override
                    public void afterCommit() {
                        eventPublisher.publishOrderCreated(event);
                    }
                }
            );
        } else {
            eventPublisher.publishOrderCreated(event);
        }

        return mapToResponse(savedOrder);
    }

    @Transactional
    public OrderResponse updateStatus(String id, String statusStr) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with id: " + id));

        OrderStatus oldStatus = order.getStatus();
        OrderStatus newStatus = OrderStatus.valueOf(statusStr);
        order.setStatus(newStatus);
        Order savedOrder = orderRepository.save(order);

        String numericId = id.substring(id.indexOf("-") + 1);
        logger.info("[OrderService] Order #{} - STATUS UPDATED", numericId);

        // Publish status changed event to queue
        eventPublisher.publishStatusChanged(id, oldStatus.name(), newStatus.name());

        return mapToResponse(savedOrder);
    }

    public DashboardStatsDTO getStats() {
        List<Order> orders = orderRepository.findAll();
        
        long totalOrders = orders.size();
        
        long activeOrders = orders.stream()
                .filter(o -> o.getStatus() != OrderStatus.DELIVERED && o.getStatus() != OrderStatus.CANCELLED)
                .count();

        long completedToday = orders.stream()
                .filter(o -> o.getStatus() == OrderStatus.DELIVERED)
                .count();

        double revenue = orders.stream()
                .filter(o -> o.getStatus() == OrderStatus.DELIVERED)
                .mapToDouble(Order::getTotalAmount)
                .sum();

        return new DashboardStatsDTO(totalOrders, activeOrders, completedToday, revenue);
    }

    public Map<String, Object> getLifecycleStats() {
        List<Order> orders = orderRepository.findAll();
        long totalOrders = orders.size();
        long cancelled = orders.stream().filter(o -> o.getStatus() == OrderStatus.CANCELLED).count();
        long delivered = orders.stream().filter(o -> o.getStatus() == OrderStatus.DELIVERED).count();

        double successRate = totalOrders > 0 ? ((double)(totalOrders - cancelled) / totalOrders) * 100 : 0.0;
        
        double avgPrepTime = 0.0;
        if (delivered > 0) {
            double totalMins = orders.stream()
                .filter(o -> o.getStatus() == OrderStatus.DELIVERED && o.getCreatedAt() != null && o.getUpdatedAt() != null)
                .mapToDouble(o -> java.time.Duration.between(o.getCreatedAt(), o.getUpdatedAt()).toMillis() / 60000.0)
                .sum();
            avgPrepTime = totalMins / delivered;
        }

        Map<String, Object> stats = new HashMap<>();
        stats.put("averagePreparationTime", Math.round(avgPrepTime * 10) / 10.0);
        stats.put("averageDeliveryTime", 0);
        stats.put("successRate", Math.round(successRate * 10) / 10.0);
        stats.put("totalFulfilled", delivered);
        return stats;
    }

    private OrderResponse mapToResponse(Order order) {
        OrderResponse response = new OrderResponse();
        response.setId(order.getId());
        response.setCustomerName(order.getCustomerName());
        response.setPhoneNumber(order.getPhoneNumber());
        response.setDeliveryAddress(order.getDeliveryAddress());
        response.setSpecialInstructions(order.getSpecialInstructions());
        response.setPriority(order.getPriority().name());
        response.setStatus(order.getStatus().name());
        response.setSubtotal(order.getSubtotal());
        response.setTax(order.getTax());
        response.setDeliveryFee(order.getDeliveryFee());
        response.setTotalAmount(order.getTotalAmount());
        response.setPaymentMethod(order.getPaymentMethod());
        response.setTransactionId(order.getTransactionId());
        response.setCreatedAt(order.getCreatedAt());
        response.setUpdatedAt(order.getUpdatedAt());
        
        if (order.getItems() != null) {
            List<OrderItemResponse> itemResponses = order.getItems().stream()
                    .map(item -> {
                        OrderItemResponse ir = new OrderItemResponse();
                        ir.setId(item.getId());
                        ir.setFoodItemName(item.getFoodItemName());
                        ir.setQuantity(item.getQuantity());
                        ir.setUnitPrice(item.getUnitPrice());
                        ir.setTotalPrice(item.getTotalPrice());
                        return ir;
                    })
                    .collect(Collectors.toList());
            response.setItems(itemResponses);
        }
        return response;
    }
}
