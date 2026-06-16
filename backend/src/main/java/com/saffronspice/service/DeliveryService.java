package com.saffronspice.service;

import com.saffronspice.dto.DeliveryResponse;
import com.saffronspice.dto.DeliveryUpdateRequest;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.model.Delivery;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.repository.DeliveryRepository;
import org.camunda.bpm.engine.RuntimeService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DeliveryService {

    private static final Logger logger = LoggerFactory.getLogger(DeliveryService.class);

    @Autowired
    private DeliveryRepository deliveryRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RuntimeService runtimeService;

    @Transactional
    public DeliveryResponse createDelivery(String orderId) {
        String numericOrderId = orderId.replace("ORD-", "");

        List<Delivery> existing = deliveryRepository.findByOrderId(orderId);
        if (!existing.isEmpty()) {
            return mapToResponse(existing.get(0));
        }

        // Mock courier assignment: default to driver Marcus Vance
        Delivery delivery = new Delivery(
                orderId,
                "DR-01",
                "Marcus Vance",
                "DRIVER_ASSIGNED",
                LocalDateTime.now().plusMinutes(25)
        );

        Delivery saved = deliveryRepository.save(delivery);
        logger.info("[DeliveryService] Order #{} - DRIVER ASSIGNED", numericOrderId);
        return mapToResponse(saved);
    }

    @Transactional
    public DeliveryResponse updateDeliveryStatus(Long deliveryId, DeliveryUpdateRequest request) {
        Delivery delivery = deliveryRepository.findById(deliveryId)
                .orElseThrow(() -> new IllegalArgumentException("Delivery record not found: " + deliveryId));

        String numericOrderId = delivery.getOrderId().replace("ORD-", "");
        String newStatus = request.getStatus();

        delivery.setDeliveryStatus(newStatus);
        if (request.getDriverId() != null) {
            delivery.setDriverId(request.getDriverId());
        }
        if (request.getDriverName() != null) {
            delivery.setDriverName(request.getDriverName());
        }

        if ("DELIVERED".equals(newStatus)) {
            delivery.setActualDeliveryTime(LocalDateTime.now());
        }

        Delivery saved = deliveryRepository.save(delivery);

        // Update Order global workflow status
        Order order = orderRepository.findById(delivery.getOrderId())
                .orElseThrow(() -> new IllegalArgumentException("Order not found: " + delivery.getOrderId()));

        if ("OUT_FOR_DELIVERY".equals(newStatus)) {
            order.setStatus(OrderStatus.OUT_FOR_DELIVERY);
            orderRepository.save(order);
            logger.info("[DeliveryService] Order #{} - OUT FOR DELIVERY", numericOrderId);
        } else if ("DELIVERED".equals(newStatus)) {
            order.setStatus(OrderStatus.DELIVERED);
            orderRepository.save(order);
            logger.info("[DeliveryService] Order #{} - DELIVERED", numericOrderId);

            // Correlate Camunda message to resume the workflow at the Receive Task
            try {
                runtimeService.createMessageCorrelation("Message_OrderDelivered")
                        .processInstanceBusinessKey(delivery.getOrderId())
                        .correlate();
                logger.info("[DeliveryService] Order #{} - Camunda Message_OrderDelivered correlated", numericOrderId);
            } catch (Exception e) {
                logger.warn("[DeliveryService] Order #{} - Could not correlate Message_OrderDelivered: {}", numericOrderId, e.getMessage());
            }
        }

        return mapToResponse(saved);
    }

    public List<DeliveryResponse> getActiveDeliveries() {
        return deliveryRepository.findAll().stream()
                .filter(d -> !"DELIVERED".equals(d.getDeliveryStatus()))
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<DeliveryResponse> getDeliveriesByOrderId(String orderId) {
        return deliveryRepository.findByOrderId(orderId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public DeliveryResponse assignDriver(String orderId, String driverId, String driverName) {
        List<Delivery> list = deliveryRepository.findByOrderId(orderId);
        Delivery d;
        if (list.isEmpty()) {
            d = new Delivery(orderId, driverId, driverName, "DRIVER_ASSIGNED", LocalDateTime.now().plusMinutes(25));
        } else {
            d = list.get(0);
            d.setDriverId(driverId);
            d.setDriverName(driverName);
            d.setDeliveryStatus("DRIVER_ASSIGNED");
        }
        Delivery saved = deliveryRepository.save(d);
        
        // Also ensure order status is updated to OUT_FOR_DELIVERY or similar
        Order order = orderRepository.findById(orderId).orElse(null);
        if (order != null) {
            order.setStatus(OrderStatus.OUT_FOR_DELIVERY);
            orderRepository.save(order);
        }
        
        return mapToResponse(saved);
    }

    private DeliveryResponse mapToResponse(Delivery delivery) {
        return new DeliveryResponse(
                delivery.getDeliveryId(),
                delivery.getOrderId(),
                delivery.getDriverId(),
                delivery.getDriverName(),
                delivery.getDeliveryStatus(),
                delivery.getEstimatedDeliveryTime(),
                delivery.getActualDeliveryTime(),
                delivery.getCreatedAt(),
                delivery.getUpdatedAt()
        );
    }
}
