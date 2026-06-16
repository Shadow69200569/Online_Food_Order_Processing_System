package com.saffronspice.workflow;

import com.saffronspice.service.DeliveryService;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Camunda Java Delegate for Delivery Processing.
 * 
 * Invokes the DeliveryService to assign a driver and create a delivery record.
 * This delegate is only reached after kitchen preparation is complete.
 * 
 * Process Variables Read:
 *   - orderId (String): The order identifier
 *   - customerName (String): Customer name for logging
 * 
 * Process Variables Written:
 *   - deliveryStatus (String): Set to 'DRIVER_ASSIGNED'
 *   - orderStatus (String): Updated to 'OUT_FOR_DELIVERY'
 */
@Component("deliveryDelegate")
public class DeliveryDelegate implements JavaDelegate {

    private static final Logger logger = LoggerFactory.getLogger(DeliveryDelegate.class);

    @Autowired
    private DeliveryService deliveryService;

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        String orderId = (String) execution.getVariable("orderId");
        String customerName = (String) execution.getVariable("customerName");

        logger.info("[Camunda] ▶ DELIVERY PROCESSING started for Order ID = {}, Customer = {}", orderId, customerName);

        // Invoke Delivery Service to register courier dispatch
        deliveryService.createDelivery(orderId);

        // Set process variables
        execution.setVariable("deliveryStatus", "DRIVER_ASSIGNED");
        execution.setVariable("orderStatus", "OUT_FOR_DELIVERY");

        logger.info("[Camunda] ✓ Delivery driver assigned successfully for Order ID = {}", orderId);
        logger.info("[Camunda] ▶ Delivery delegate completed. deliveryStatus = DRIVER_ASSIGNED");
    }
}
