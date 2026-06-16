package com.saffronspice.workflow;

import com.saffronspice.dto.CreateOrderRequest;
import com.saffronspice.dto.OrderItemRequest;
import com.saffronspice.dto.OrderResponse;
import com.saffronspice.model.Order;
import com.saffronspice.model.OrderStatus;
import com.saffronspice.repository.OrderRepository;
import com.saffronspice.service.OrderService;
import com.saffronspice.service.PaymentService;
import org.camunda.bpm.engine.HistoryService;
import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.history.HistoricProcessInstance;
import org.camunda.bpm.engine.history.HistoricVariableInstance;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@ActiveProfiles("test")
@DisplayName("System End-to-End Workflow Integration Tests")
class SystemEndToEndIntegrationTest {

    @Autowired
    private OrderService orderService;

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private RuntimeService runtimeService;

    @Autowired
    private HistoryService historyService;

    @Test
    @DisplayName("Should process order end-to-end through happy path (Payment Success -> Delivered)")
    void shouldExecuteHappyPathWorkflow() throws Exception {
        // Set payment success rate to 100%
        paymentService.setSuccessRate(1.0);

        CreateOrderRequest request = createTestOrderRequest("Tony Stark");
        OrderResponse response = orderService.createOrder(request);
        String orderId = response.getId();

        // Await workflow completion
        HistoricProcessInstance historicInstance = awaitWorkflowCompletion(orderId);
        assertNotNull(historicInstance);

        // Verify variables
        List<HistoricVariableInstance> variables = historyService.createHistoricVariableInstanceQuery()
                .processInstanceId(historicInstance.getId())
                .list();

        String workflowStatus = getVariableValue(variables, "workflowStatus");
        String paymentStatus = getVariableValue(variables, "paymentStatus");

        assertEquals("SUCCESS", paymentStatus);
        assertEquals("COMPLETED", workflowStatus);

        // Verify database final state
        Order finalOrder = orderRepository.findById(orderId).orElse(null);
        assertNotNull(finalOrder);
        assertEquals(OrderStatus.DELIVERED, finalOrder.getStatus());
    }

    @Test
    @DisplayName("Should process order end-to-end through failure path (Payment Failed -> Cancelled)")
    void shouldExecuteFailurePathWorkflow() throws Exception {
        // Set payment success rate to 0% (Forced failure)
        paymentService.setSuccessRate(0.0);

        CreateOrderRequest request = createTestOrderRequest("Loki Laufeyson");
        OrderResponse response = orderService.createOrder(request);
        String orderId = response.getId();

        // Await workflow completion
        HistoricProcessInstance historicInstance = awaitWorkflowCompletion(orderId);
        assertNotNull(historicInstance);

        // Verify variables
        List<HistoricVariableInstance> variables = historyService.createHistoricVariableInstanceQuery()
                .processInstanceId(historicInstance.getId())
                .list();

        String workflowStatus = getVariableValue(variables, "workflowStatus");
        String paymentStatus = getVariableValue(variables, "paymentStatus");

        assertEquals("FAILED", paymentStatus);
        assertEquals("FAILED", workflowStatus);

        // Verify database final state
        Order finalOrder = orderRepository.findById(orderId).orElse(null);
        assertNotNull(finalOrder);
        assertEquals(OrderStatus.CANCELLED, finalOrder.getStatus());
    }

    private CreateOrderRequest createTestOrderRequest(String customerName) {
        CreateOrderRequest request = new CreateOrderRequest();
        request.setCustomerName(customerName);
        request.setPhoneNumber("+91 9900990099");
        request.setDeliveryAddress("Avengers Tower");
        request.setSpecialInstructions("Leave with Jarvis");
        request.setPriority("NORMAL");
        request.setPaymentMethod("UPI");
        
        OrderItemRequest item = new OrderItemRequest();
        item.setFoodItemName("Butter Chicken");
        item.setQuantity(2);
        item.setUnitPrice(15.00);
        request.setItems(List.of(item));
        return request;
    }

    private HistoricProcessInstance awaitWorkflowCompletion(String orderId) throws InterruptedException {
        HistoricProcessInstance historicInstance = null;
        for (int i = 0; i < 25; i++) {
            historicInstance = historyService.createHistoricProcessInstanceQuery()
                    .processInstanceBusinessKey(orderId)
                    .singleResult();
            if (historicInstance != null && historicInstance.getEndTime() != null) {
                break;
            }
            Thread.sleep(200);
        }
        return historicInstance;
    }

    private String getVariableValue(List<HistoricVariableInstance> variables, String name) {
        return variables.stream()
                .filter(v -> name.equals(v.getName()))
                .map(v -> (String) v.getValue())
                .findFirst().orElse(null);
    }
}
