package com.saffronspice.workflow;

import com.saffronspice.service.KitchenService;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Camunda Java Delegate for Kitchen Preparation.
 * 
 * Invokes the KitchenService to create a kitchen ticket for food preparation.
 * This delegate is only reached if payment was successful (via Exclusive Gateway).
 * 
 * Process Variables Read:
 *   - orderId (String): The order identifier
 *   - customerName (String): Customer name for logging
 * 
 * Process Variables Written:
 *   - kitchenStatus (String): Set to 'RECEIVED' upon ticket creation
 *   - orderStatus (String): Updated to 'KITCHEN_PREPARATION'
 */
@Component("kitchenDelegate")
public class KitchenDelegate implements JavaDelegate {

    private static final Logger logger = LoggerFactory.getLogger(KitchenDelegate.class);

    @Autowired
    private KitchenService kitchenService;

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        String orderId = (String) execution.getVariable("orderId");
        String customerName = (String) execution.getVariable("customerName");

        logger.info("[Camunda] ▶ KITCHEN PREPARATION started for Order ID = {}, Customer = {}", orderId, customerName);

        // Invoke Kitchen Service to register the kitchen ticket
        kitchenService.createTicket(orderId);

        // Set process variables
        execution.setVariable("kitchenStatus", "RECEIVED");
        execution.setVariable("orderStatus", "KITCHEN_PREPARATION");

        logger.info("[Camunda] ✓ Kitchen ticket created successfully for Order ID = {}", orderId);
        logger.info("[Camunda] ▶ Kitchen delegate completed. kitchenStatus = RECEIVED");
    }
}
