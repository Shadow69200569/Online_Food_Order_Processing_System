package com.saffronspice.messaging;

import com.saffronspice.config.JmsConfig;
import com.saffronspice.dto.OrderCreatedEvent;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jms.core.JmsTemplate;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class OrderEventPublisher {

    private static final Logger logger = LoggerFactory.getLogger(OrderEventPublisher.class);

    @Autowired
    private JmsTemplate jmsTemplate;

    public void publishOrderCreated(OrderCreatedEvent event) {
        String numericId = event.getOrderId().replace("ORD-", "");
        
        try {
            jmsTemplate.convertAndSend(JmsConfig.ORDER_CREATED_QUEUE, event);
            logger.info("[OrderService] Order #{} - EVENT PUBLISHED", numericId);
            logger.info("[ActiveMQ] Message Published To {}", JmsConfig.ORDER_CREATED_QUEUE);
        } catch (Exception e) {
            logger.error("Failed to publish ActiveMQ event for order: {}", event.getOrderId(), e);
        }
    }

    public void publishStatusChanged(String orderId, String oldStatus, String newStatus) {
        Map<String, Object> message = new HashMap<>();
        message.put("orderId", orderId);
        message.put("oldStatus", oldStatus);
        message.put("newStatus", newStatus);
        message.put("timestamp", System.currentTimeMillis());

        try {
            jmsTemplate.convertAndSend(JmsConfig.ORDER_STATUS_QUEUE, message);
        } catch (Exception e) {
            logger.error("Failed to publish ActiveMQ status changed event for order: {}", orderId, e);
        }
    }
}
