package com.saffronspice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response DTO for Camunda Workflow status tracking.
 * 
 * Contains all process variables and state information
 * for a specific order's workflow instance.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkflowStatusResponse {

    /** The order identifier (business key) */
    private String orderId;

    /** Camunda process instance identifier */
    private String processInstanceId;

    /** Current process state: ACTIVE or COMPLETED */
    private String processState;

    /** Customer name from the order */
    private String customerName;

    /** Current order status: PLACED, PAYMENT_SUCCESS, KITCHEN_PREPARATION, etc. */
    private String orderStatus;

    /** Payment status: PENDING, SUCCESS, FAILED */
    private String paymentStatus;

    /** Kitchen status: PENDING, RECEIVED, PREPARING, READY */
    private String kitchenStatus;

    /** Delivery status: PENDING, DRIVER_ASSIGNED, OUT_FOR_DELIVERY, DELIVERED */
    private String deliveryStatus;

    /** Overall workflow status: STARTED, COMPLETED, FAILED */
    private String workflowStatus;

    /** Payment transaction reference (null if payment not yet processed) */
    private String transactionReference;
}
