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
 * Camunda Java Delegate for Order Cancellation (Failure Path).
 * 
 * This delegate is executed when payment fails. It cancels the order
 * and terminates the workflow with a FAILED status.
 * 
 * Process Variables Read:
 *   - orderId (String): The order identifier
 *   - customerName (String): Customer name for logging
 *   - paymentStatus (String): Payment outcome (should be 'FAILED')
 * 
 * Process Variables Written:
 *   - orderStatus (String): Set to 'CANCELLED'
 *   - workflowStatus (String): Set to 'FAILED'
 */
@Component("orderCancellationDelegate")
public class OrderCancellationDelegate implements JavaDelegate {

    private static final Logger logger = LoggerFactory.getLogger(OrderCancellationDelegate.class);

    @Autowired
    private OrderRepository orderRepository;

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        String orderId = (String) execution.getVariable("orderId");
        String customerName = (String) execution.getVariable("customerName");
        String paymentStatus = (String) execution.getVariable("paymentStatus");

        logger.info("[Camunda] ▶ ORDER CANCELLATION started for Order ID = {}", orderId);

        // Update order status to CANCELLED
        Order order = orderRepository.findById(orderId).orElse(null);
        if (order != null) {
            order.setStatus(OrderStatus.CANCELLED);
            orderRepository.save(order);
            logger.info("[Camunda] ✓ Order {} status updated to CANCELLED in database", orderId);
        } else {
            logger.warn("[Camunda] ⚠ Order {} not found in database during cancellation", orderId);
        }

        // Set final process variables
        execution.setVariable("orderStatus", "CANCELLED");
        execution.setVariable("workflowStatus", "FAILED");

        logger.warn("[Camunda] ═══════════════════════════════════════════════════");
        logger.warn("[Camunda] ✗ WORKFLOW TERMINATED - PAYMENT FAILURE");
        logger.warn("[Camunda]   Order ID       : {}", orderId);
        logger.warn("[Camunda]   Customer       : {}", customerName);
        logger.warn("[Camunda]   Payment        : {}", paymentStatus);
        logger.warn("[Camunda]   Final Status   : CANCELLED");
        logger.warn("[Camunda]   Workflow Status : FAILED");
        logger.warn("[Camunda] ═══════════════════════════════════════════════════");
    }
}
