package com.saffronspice.workflow;

import com.saffronspice.dto.PaymentProcessRequest;
import com.saffronspice.dto.PaymentResponse;
import com.saffronspice.service.PaymentService;
import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Camunda Java Delegate for Payment Processing.
 * 
 * Invokes the PaymentService to process payment for the order.
 * Sets process variable 'paymentStatus' to either 'SUCCESS' or 'FAILED'.
 * The Exclusive Gateway downstream uses this variable to branch the workflow.
 * 
 * Process Variables Read:
 *   - orderId (String): The order identifier
 *   - totalAmount (Double): The payment amount
 *   - customerName (String): Customer name for logging
 * 
 * Process Variables Written:
 *   - paymentStatus (String): 'SUCCESS' or 'FAILED'
 *   - transactionReference (String): Payment transaction reference ID
 *   - orderStatus (String): Updated order status
 */
@Component("paymentDelegate")
public class PaymentDelegate implements JavaDelegate {

    private static final Logger logger = LoggerFactory.getLogger(PaymentDelegate.class);

    @Autowired
    private PaymentService paymentService;

    @Override
    public void execute(DelegateExecution execution) throws Exception {
        String orderId = (String) execution.getVariable("orderId");
        String customerName = (String) execution.getVariable("customerName");
        Double totalAmount = (Double) execution.getVariable("totalAmount");
        
        if (totalAmount == null) {
            totalAmount = 25.00; // default fallback amount
        }

        String itemString = (String) execution.getVariable("item");
        if (itemString != null && itemString.contains("Payment Failure Tester")) {
            execution.setVariable("paymentStatus", "FAILED");
            execution.setVariable("transactionReference", "TXN-FAILED-" + System.currentTimeMillis());
            execution.setVariable("orderStatus", "PAYMENT_FAILED");
            logger.warn("[Camunda] ✗ SIMULATED PAYMENT FAILURE for Order ID = {}", orderId);
            return;
        }

        logger.info("[Camunda] ▶ PAYMENT PROCESSING started for Order ID = {}, Customer = {}", orderId, customerName);

        // Check if a UPI payment was already confirmed via the frontend
        java.util.Optional<com.saffronspice.dto.PaymentResponse> existingPayment = 
                paymentService.findSuccessfulPayment(orderId);

        if (existingPayment.isPresent()) {
            // UPI payment already confirmed — skip mock processing
            com.saffronspice.dto.PaymentResponse existing = existingPayment.get();
            execution.setVariable("paymentStatus", "SUCCESS");
            execution.setVariable("transactionReference", existing.getTransactionReference());
            execution.setVariable("orderStatus", "PAYMENT_SUCCESS");
            logger.info("[Camunda] ✓ PAYMENT ALREADY CONFIRMED (UPI) for Order ID = {}, Transaction = {}", orderId, existing.getTransactionReference());
        } else {
            // Execute standard payment processing via PaymentService
            PaymentProcessRequest request = new PaymentProcessRequest(orderId, totalAmount, "UPI");
            PaymentResponse response = paymentService.processPayment(request);

            execution.setVariable("paymentStatus", response.getStatus());
            execution.setVariable("transactionReference", response.getTransactionReference());

            if ("SUCCESS".equals(response.getStatus())) {
                execution.setVariable("orderStatus", "PAYMENT_SUCCESS");
                logger.info("[Camunda] ✓ PAYMENT SUCCESS for Order ID = {}, Transaction = {}", orderId, response.getTransactionReference());
            } else {
                execution.setVariable("orderStatus", "PAYMENT_FAILED");
                logger.warn("[Camunda] ✗ PAYMENT FAILED for Order ID = {}", orderId);
            }
        }

        logger.info("[Camunda] ▶ Payment delegate completed. paymentStatus = {}", execution.getVariable("paymentStatus"));
    }
}
