package com.saffronspice.messaging;

import com.saffronspice.config.JmsConfig;
import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.MismatchingMessageCorrelationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jms.annotation.JmsListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class OrderStatusConsumer {

    private static final Logger logger = LoggerFactory.getLogger(OrderStatusConsumer.class);

    @Autowired
    private RuntimeService runtimeService;

    @JmsListener(destination = JmsConfig.ORDER_STATUS_QUEUE)
    public void consumeOrderStatusChanged(Map<String, Object> message) {
        String orderId = (String) message.get("orderId");
        String newStatus = (String) message.get("newStatus");

        logger.info("[ActiveMQ] ▶ Received order.status.changed event for Order ID: {} - New Status: {}", orderId, newStatus);

        try {
            if ("FOOD_READY".equals(newStatus)) {
                runtimeService.createMessageCorrelation("Message_FoodReady")
                        .processInstanceBusinessKey(orderId)
                        .correlate();
                logger.info("[Camunda] Correlated Message_FoodReady for order: {}", orderId);
            } else if ("DELIVERED".equals(newStatus)) {
                runtimeService.createMessageCorrelation("Message_OrderDelivered")
                        .processInstanceBusinessKey(orderId)
                        .correlate();
                logger.info("[Camunda] Correlated Message_OrderDelivered for order: {}", orderId);
            }
        } catch (MismatchingMessageCorrelationException e) {
            logger.warn("[Camunda] Could not correlate message for order {}. Process might not be waiting for it yet.", orderId);
        } catch (Exception e) {
            logger.error("[ActiveMQ] ✗ Consumer execution failed for Order ID: {}", orderId, e);
            throw new RuntimeException("Forced JMS rollback for retry: " + e.getMessage(), e);
        }
    }
}
