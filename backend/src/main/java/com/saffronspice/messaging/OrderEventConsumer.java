package com.saffronspice.messaging;

import com.saffronspice.config.JmsConfig;
import com.saffronspice.dto.OrderCreatedEvent;
import org.camunda.bpm.engine.RuntimeService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jms.annotation.JmsListener;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

/**
 * ActiveMQ Consumer that triggers the Camunda BPMN workflow.
 * 
 * Listens on the 'order.created' queue for OrderCreatedEvent messages.
 * When a message is consumed, it starts a new Camunda process instance
 * of the 'orderProcess' with all required process variables.
 * 
 * Process Variables Initialized:
 *   - orderId (String): The order identifier (used as business key)
 *   - customerName (String): Customer name
 *   - item (String): Ordered item summary
 *   - totalAmount (Double): Total payment amount
 *   - orderStatus (String): Initial status = 'PLACED'
 *   - paymentStatus (String): Initial = 'PENDING'
 *   - kitchenStatus (String): Initial = 'PENDING'
 *   - deliveryStatus (String): Initial = 'PENDING'
 *   - workflowStatus (String): Initial = 'STARTED'
 */
@Component
public class OrderEventConsumer {

    private static final Logger logger = LoggerFactory.getLogger(OrderEventConsumer.class);

    @Autowired
    private RuntimeService runtimeService;

    @JmsListener(destination = JmsConfig.ORDER_CREATED_QUEUE)
    public void consumeOrderCreated(OrderCreatedEvent event) {
        try {
            logger.info("[ActiveMQ] ▶ Received order.created event for Order ID: {}", event.getOrderId());

            // Initialize all process variables for Camunda workflow
            Map<String, Object> variables = new HashMap<>();
            variables.put("orderId", event.getOrderId());
            variables.put("customerName", event.getCustomerName());
            variables.put("item", event.getItem());
            variables.put("totalAmount", event.getAmount());
            variables.put("orderStatus", "PLACED");
            variables.put("paymentStatus", "PENDING");
            variables.put("kitchenStatus", "PENDING");
            variables.put("deliveryStatus", "PENDING");
            variables.put("workflowStatus", "STARTED");

            // Start Camunda process instance with business key = orderId
            runtimeService.startProcessInstanceByKey("orderProcess", event.getOrderId(), variables);

            logger.info("[ActiveMQ] ✓ Camunda workflow started successfully for Order ID: {}", event.getOrderId());
            logger.info("[ActiveMQ] ▶ Process Variables: orderId={}, customer={}, amount={}", 
                    event.getOrderId(), event.getCustomerName(), event.getAmount());
        } catch (Exception e) {
            logger.error("[ActiveMQ] ✗ Consumer execution failed for Order ID: {}", event.getOrderId(), e);
            throw new RuntimeException("Forced JMS rollback for retry: " + e.getMessage(), e);
        }
    }
}
