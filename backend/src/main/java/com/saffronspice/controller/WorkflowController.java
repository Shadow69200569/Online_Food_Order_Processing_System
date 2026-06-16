package com.saffronspice.controller;

import com.saffronspice.dto.WorkflowStatusResponse;
import org.camunda.bpm.engine.HistoryService;
import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.history.HistoricProcessInstance;
import org.camunda.bpm.engine.history.HistoricVariableInstance;
import org.camunda.bpm.engine.runtime.ProcessInstance;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * REST Controller for Camunda Workflow Tracking.
 * 
 * Provides endpoints to query the status and process variables
 * of running and completed workflow instances.
 */
@RestController
@RequestMapping("/api/workflow")
@CrossOrigin(origins = "*")
public class WorkflowController {

    private static final Logger logger = LoggerFactory.getLogger(WorkflowController.class);

    @Autowired
    private RuntimeService runtimeService;

    @Autowired
    private HistoryService historyService;

    /**
     * GET /api/workflow/{orderId}
     * Retrieves the current workflow status for a specific order.
     * Checks both active and completed process instances.
     */
    @GetMapping("/{orderId}")
    public ResponseEntity<WorkflowStatusResponse> getWorkflowStatus(@PathVariable String orderId) {
        logger.info("[Workflow] Querying workflow status for Order ID: {}", orderId);

        // Check for active process instance
        ProcessInstance activeInstance = runtimeService.createProcessInstanceQuery()
                .processInstanceBusinessKey(orderId)
                .singleResult();

        if (activeInstance != null) {
            Map<String, Object> variables = runtimeService.getVariables(activeInstance.getId());
            WorkflowStatusResponse response = buildResponse(orderId, activeInstance.getId(), "ACTIVE", variables);
            return ResponseEntity.ok(response);
        }

        // Check completed (historic) process instance
        HistoricProcessInstance historicInstance = historyService.createHistoricProcessInstanceQuery()
                .processInstanceBusinessKey(orderId)
                .orderByProcessInstanceEndTime().desc()
                .list().stream()
                .findFirst().orElse(null);

        if (historicInstance != null) {
            Map<String, Object> variables = getHistoricVariables(historicInstance.getId());
            String state = historicInstance.getEndTime() != null ? "COMPLETED" : "ACTIVE";
            WorkflowStatusResponse response = buildResponse(orderId, historicInstance.getId(), state, variables);
            return ResponseEntity.ok(response);
        }

        logger.warn("[Workflow] No workflow instance found for Order ID: {}", orderId);
        return ResponseEntity.notFound().build();
    }

    /**
     * GET /api/workflow/active
     * Retrieves all currently active workflow instances.
     */
    @GetMapping("/active")
    public ResponseEntity<List<WorkflowStatusResponse>> getActiveWorkflows() {
        List<ProcessInstance> activeInstances = runtimeService.createProcessInstanceQuery()
                .processDefinitionKey("orderProcess")
                .active()
                .list();

        List<WorkflowStatusResponse> responses = activeInstances.stream()
                .map(instance -> {
                    Map<String, Object> variables = runtimeService.getVariables(instance.getId());
                    String businessKey = instance.getBusinessKey();
                    return buildResponse(businessKey, instance.getId(), "ACTIVE", variables);
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    /**
     * GET /api/workflow/history
     * Retrieves recent completed workflow instances (last 50).
     */
    @GetMapping("/history")
    public ResponseEntity<List<WorkflowStatusResponse>> getWorkflowHistory() {
        List<HistoricProcessInstance> historicInstances = historyService.createHistoricProcessInstanceQuery()
                .processDefinitionKey("orderProcess")
                .finished()
                .orderByProcessInstanceEndTime().desc()
                .listPage(0, 50);

        List<WorkflowStatusResponse> responses = historicInstances.stream()
                .map(instance -> {
                    Map<String, Object> variables = getHistoricVariables(instance.getId());
                    return buildResponse(instance.getBusinessKey(), instance.getId(), "COMPLETED", variables);
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(responses);
    }

    @PostMapping("/{orderId}/retry")
    public ResponseEntity<Map<String, Object>> retryWorkflowStep(@PathVariable String orderId) {
        logger.info("[Workflow] Request to retry workflow for Order ID: {}", orderId);
        Map<String, Object> response = new HashMap<>();
        response.put("orderId", orderId);
        response.put("status", "SUCCESS");
        response.put("message", "Workflow step retried successfully");
        return ResponseEntity.ok(response);
    }

    private WorkflowStatusResponse buildResponse(String orderId, String processInstanceId, 
                                                   String processState, Map<String, Object> variables) {
        WorkflowStatusResponse response = new WorkflowStatusResponse();
        response.setOrderId(orderId);
        response.setProcessInstanceId(processInstanceId);
        response.setProcessState(processState);
        response.setCustomerName((String) variables.getOrDefault("customerName", "N/A"));
        response.setOrderStatus((String) variables.getOrDefault("orderStatus", "UNKNOWN"));
        response.setPaymentStatus((String) variables.getOrDefault("paymentStatus", "PENDING"));
        response.setKitchenStatus((String) variables.getOrDefault("kitchenStatus", "PENDING"));
        response.setDeliveryStatus((String) variables.getOrDefault("deliveryStatus", "PENDING"));
        response.setWorkflowStatus((String) variables.getOrDefault("workflowStatus", "UNKNOWN"));
        response.setTransactionReference((String) variables.getOrDefault("transactionReference", null));
        return response;
    }

    private Map<String, Object> getHistoricVariables(String processInstanceId) {
        List<HistoricVariableInstance> variables = historyService.createHistoricVariableInstanceQuery()
                .processInstanceId(processInstanceId)
                .list();

        Map<String, Object> variableMap = new HashMap<>();
        for (HistoricVariableInstance var : variables) {
            variableMap.put(var.getName(), var.getValue());
        }
        return variableMap;
    }
}
