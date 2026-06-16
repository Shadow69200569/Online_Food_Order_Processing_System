package com.saffronspice.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import jakarta.jms.ConnectionFactory;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class DeliveryControllerIntegrationTest {

    @MockBean
    private ConnectionFactory connectionFactory;

    @Autowired
    private MockMvc mockMvc;

    @Test
    public void testGetActiveDeliveriesEndpoint() throws Exception {
        mockMvc.perform(get("/api/delivery/active"))
                .andExpect(status().isOk());
    }

    @Test
    public void testCreateDeliveryValidationFailure() throws Exception {
        mockMvc.perform(post("/api/delivery")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    public void testUpdateDeliveryStatusNotFound() throws Exception {
        mockMvc.perform(put("/api/delivery/999/status")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"status\":\"OUT_FOR_DELIVERY\"}"))
                .andExpect(status().isNotFound());
    }
}
