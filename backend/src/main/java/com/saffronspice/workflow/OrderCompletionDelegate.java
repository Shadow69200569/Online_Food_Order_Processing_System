package com.saffronspice.workflow;

import com.saffronspice.model.Order;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.repository.OrderRepository;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Camunda Java Delegate for Order Completion (Happy Path).
 * 
 * This delegate is the final step in the successful workflow path.
 * It marks the order as DELIVERED and the workflow as COMPLETED.
 * 
 * Process Variables Read:
 *   - orderId (String): The order identifier
 *   - customerName (String): Customer name for logging
 *   - paymentStatus (String): Payment outcome
 *   - transactionReference (String): Payment transaction ID
 * 
 * Process Variables Written:
 *   - orderStatus (String): Set to 'DELIVERED'
 *   - workflowStatus (String): Set to 'COMPLETED'
 */
@Component("orderCompletionDelegate")
public class OrderCompletionDelegate implements JavaDelegate {

    private static final Logger logger = LoggerFactory.getLogger(OrderCompletionDelegate.class);

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        String orderId = (String) execution.getVariable("orderId");
        String customerName = (String) execution.getVariable("customerName");
        String paymentStatus = (String) execution.getVariable("paymentStatus");
        String transactionRef = (String) execution.getVariable("transactionReference");

        logger.info("[Camunda] ▶ ORDER COMPLETION started for Order ID = {}", orderId);

        // Update order status to DELIVERED
        Order order = orderRepository.findById(orderId).orElse(null);
        if (order != null) {
            order.setStatus(OrderStatus.DELIVERED);
            orderRepository.save(order);
            logger.info("[Camunda] ✓ Order {} status updated to DELIVERED in database", orderId);
        } else {
            logger.warn("[Camunda] ⚠ Order {} not found in database during completion", orderId);
        }

        // Set final process variables
        execution.setVariable("orderStatus", "DELIVERED");
        execution.setVariable("workflowStatus", "COMPLETED");

        logger.info("[Camunda] ═══════════════════════════════════════════════════");
        logger.info("[Camunda] ✓ WORKFLOW COMPLETED SUCCESSFULLY");
        logger.info("[Camunda]   Order ID       : {}", orderId);
        logger.info("[Camunda]   Customer       : {}", customerName);
        logger.info("[Camunda]   Payment        : {}", paymentStatus);
        logger.info("[Camunda]   Transaction    : {}", transactionRef);
        logger.info("[Camunda]   Final Status   : DELIVERED");
        logger.info("[Camunda]   Workflow Status : COMPLETED");
        logger.info("[Camunda] ═══════════════════════════════════════════════════");
    }
}
