package com.saffronspice.messaging;

import com.saffronspice.config.JmsConfig;
import com.saffronspice.dto.OrderCreatedEvent;
import org.camunda.bpm.engine.RuntimeService;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.jms.core.JmsTemplate;

import java.time.LocalDateTime;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@SpringBootTest
public class JmsMessagingIntegrationTest {

    @Autowired
    private JmsTemplate jmsTemplate;

    @MockBean
    private RuntimeService runtimeService;

    @Test
    public void testPublishAndConsumeFlow() throws Exception {
        OrderCreatedEvent event = new OrderCreatedEvent(
                "ORD-9999",
                "Alice Eventer",
                "Naan Bread x5",
                10.00,
                "PLACED",
                LocalDateTime.now()
        );

        // Send message using jmsTemplate
        jmsTemplate.convertAndSend(JmsConfig.ORDER_CREATED_QUEUE, event);

        // Allow some time for listener container to fetch and process message
        Thread.sleep(2000);

        // Verify that Camunda runtimeService was called to start workflow by the consumer
        ArgumentCaptor<Map> variablesCaptor = ArgumentCaptor.forClass(Map.class);
        verify(runtimeService, timeout(5000).times(1))
                .startProcessInstanceByKey(eq("orderProcess"), eq("ORD-9999"), variablesCaptor.capture());

        Map<String, Object> variables = variablesCaptor.getValue();
        assertNotNull(variables);
        assertEquals("ORD-9999", variables.get("orderId"));
        assertEquals("Alice Eventer", variables.get("customerName"));
        assertEquals(10.00, variables.get("totalAmount"));
    }
}
